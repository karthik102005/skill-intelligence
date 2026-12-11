package in.gov.mospi.skillintelligence.competency;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AuditService;
import in.gov.mospi.skillintelligence.profile.EmployeeProfileEntity;
import in.gov.mospi.skillintelligence.profile.EmployeeProfileRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class CompetencyService {

    private final CompetencyCategoryRepository categoryRepository;
    private final CompetencyRepository competencyRepository;
    private final RoleCompetencyTargetRepository roleTargetRepository;
    private final CompetencyEvidenceRepository evidenceRepository;
    private final EmployeeProfileRepository profileRepository;
    private final ScoringPolicy scoringPolicy;
    private final AuditService auditService;

    public CompetencyService(
            CompetencyCategoryRepository categoryRepository,
            CompetencyRepository competencyRepository,
            RoleCompetencyTargetRepository roleTargetRepository,
            CompetencyEvidenceRepository evidenceRepository,
            EmployeeProfileRepository profileRepository,
            ScoringPolicy scoringPolicy,
            AuditService auditService
    ) {
        this.categoryRepository = categoryRepository;
        this.competencyRepository = competencyRepository;
        this.roleTargetRepository = roleTargetRepository;
        this.evidenceRepository = evidenceRepository;
        this.profileRepository = profileRepository;
        this.scoringPolicy = scoringPolicy;
        this.auditService = auditService;
    }

    @Transactional(readOnly = true)
    public FrameworkResponse listFramework() {
        List<CompetencyCategoryEntity> categories = categoryRepository.findAllByOrderByDisplayOrderAsc();
        Map<Long, CompetencyCategoryEntity> categoryMap = categories.stream()
                .collect(Collectors.toMap(CompetencyCategoryEntity::getId, Function.identity()));

        List<CompetencyDto> competencies = competencyRepository.findByActiveTrueOrderByIdAsc().stream()
                .map(c -> {
                    CompetencyCategoryEntity cat = categoryMap.get(c.getCategoryId());
                    return new CompetencyDto(
                            c.getId(),
                            c.getCategoryId(),
                            cat != null ? cat.getCode() : "GENERAL",
                            cat != null ? cat.getName() : "General",
                            c.getCode(),
                            c.getName(),
                            c.getDescription(),
                            c.getDefaultTargetLevel(),
                            c.isIllustrative(),
                            c.isActive()
                    );
                })
                .toList();

        List<CategoryDto> catDtos = categories.stream()
                .map(c -> new CategoryDto(c.getId(), c.getCode(), c.getName(), c.getDescription(), c.getDisplayOrder(), c.isIllustrative()))
                .toList();

        return new FrameworkResponse(catDtos, competencies);
    }

    @Transactional(readOnly = true)
    public List<CompetencyGapDto> getLearnerGaps(AuthenticatedUser principal) {
        String jobRole = profileRepository.findByUserId(principal.userId())
                .map(EmployeeProfileEntity::getJobRole)
                .orElse(null);

        Map<Long, CompetencyCategoryEntity> categories = categoryRepository.findAll().stream()
                .collect(Collectors.toMap(CompetencyCategoryEntity::getId, Function.identity()));

        Map<Long, Integer> roleTargets = jobRole == null || jobRole.isBlank()
                ? Map.of()
                : roleTargetRepository.findByJobRoleIgnoreCase(jobRole).stream()
                        .collect(Collectors.toMap(RoleCompetencyTargetEntity::getCompetencyId, RoleCompetencyTargetEntity::getTargetLevel));

        Map<Long, CompetencyEvidenceEntity> evidenceByComp = evidenceRepository.findByUserId(principal.userId()).stream()
                .collect(Collectors.toMap(CompetencyEvidenceEntity::getCompetencyId, Function.identity()));

        return competencyRepository.findByActiveTrueOrderByIdAsc().stream()
                .map(comp -> {
                    CompetencyCategoryEntity cat = categories.get(comp.getCategoryId());
                    CompetencyEvidenceEntity ev = evidenceByComp.get(comp.getId());
                    int target = roleTargets.getOrDefault(comp.getId(), comp.getDefaultTargetLevel());
                    if (ev == null) {
                        return new CompetencyGapDto(
                                comp.getId(),
                                comp.getCode(),
                                comp.getName(),
                                cat != null ? cat.getName() : "General",
                                0.0,
                                null,
                                0.0,
                                1,
                                scoringPolicy.levelLabel(1),
                                target,
                                scoringPolicy.levelLabel(target),
                                Math.max(0, target - 1),
                                true,
                                "NOT_ASSESSED",
                                "Complete a diagnostic assessment to establish your baseline for " + comp.getName() + ".",
                                null
                        );
                    }
                    int currentLevel = ev.getCurrentLevel();
                    int gap = Math.max(0, target - currentLevel);
                    String action = gap > 0
                            ? "Close " + gap + "-level gap via recommended learning and validated quiz practice."
                            : "Target proficiency met. Maintain skills with periodic refresher quizzes.";
                    return new CompetencyGapDto(
                            comp.getId(),
                            comp.getCode(),
                            comp.getName(),
                            cat != null ? cat.getName() : "General",
                            ev.getLatestAssessmentScore().doubleValue(),
                            ev.getValidatedEvidenceScore() != null ? ev.getValidatedEvidenceScore().doubleValue() : null,
                            ev.getCombinedScore().doubleValue(),
                            currentLevel,
                            scoringPolicy.levelLabel(currentLevel),
                            target,
                            scoringPolicy.levelLabel(target),
                            gap,
                            ev.isProvisional(),
                            ev.getEvidenceSource(),
                            action,
                            ev.getUpdatedAt()
                    );
                })
                .toList();
    }

    @Transactional
    public void recordAssessmentScore(Long userId, Long competencyId, double assessmentScore) {
        CompetencyEntity comp = competencyRepository.findById(competencyId).orElse(null);
        if (comp == null) return;

        int target = resolveTargetLevel(userId, comp);
        CompetencyEvidenceEntity ev = evidenceRepository.findByUserIdAndCompetencyId(userId, competencyId)
                .orElseGet(() -> {
                    CompetencyEvidenceEntity created = new CompetencyEvidenceEntity();
                    created.setUserId(userId);
                    created.setCompetencyId(competencyId);
                    return created;
                });

        Double validated = ev.getValidatedEvidenceScore() != null ? ev.getValidatedEvidenceScore().doubleValue() : null;
        ScoringPolicy.ScoreCalculation calc = scoringPolicy.computeScore(assessmentScore, validated, target);
        applyCalculation(ev, calc);
        evidenceRepository.save(ev);
    }

    @Transactional
    public void recordValidatedQuizEvidence(Long userId, Long competencyId, double quizScore) {
        if (competencyId == null) return;
        CompetencyEntity comp = competencyRepository.findById(competencyId).orElse(null);
        if (comp == null) return;

        int target = resolveTargetLevel(userId, comp);
        CompetencyEvidenceEntity ev = evidenceRepository.findByUserIdAndCompetencyId(userId, competencyId)
                .orElseGet(() -> {
                    CompetencyEvidenceEntity created = new CompetencyEvidenceEntity();
                    created.setUserId(userId);
                    created.setCompetencyId(competencyId);
                    return created;
                });

        double baseAssess = ev.getLatestAssessmentScore() != null && ev.getLatestAssessmentScore().doubleValue() > 0
                ? ev.getLatestAssessmentScore().doubleValue()
                : quizScore;
        ScoringPolicy.ScoreCalculation calc = scoringPolicy.computeScore(baseAssess, quizScore, target);
        applyCalculation(ev, calc);
        evidenceRepository.save(ev);
    }

    private void applyCalculation(CompetencyEvidenceEntity ev, ScoringPolicy.ScoreCalculation calc) {
        ev.setLatestAssessmentScore(calc.assessmentScore());
        ev.setValidatedEvidenceScore(calc.validatedEvidenceScore());
        ev.setCombinedScore(calc.combinedScore());
        ev.setCurrentLevel(calc.currentLevel());
        ev.setTargetLevel(calc.targetLevel());
        ev.setGapLevels(calc.gapLevels());
        ev.setProvisional(calc.provisional());
        ev.setEvidenceSource(calc.evidenceSource());
        ev.setUpdatedAt(Instant.now());
    }

    private int resolveTargetLevel(Long userId, CompetencyEntity comp) {
        String jobRole = profileRepository.findByUserId(userId).map(EmployeeProfileEntity::getJobRole).orElse(null);
        if (jobRole != null && !jobRole.isBlank()) {
            return roleTargetRepository.findByJobRoleIgnoreCaseAndCompetencyId(jobRole, comp.getId())
                    .map(RoleCompetencyTargetEntity::getTargetLevel)
                    .orElse(comp.getDefaultTargetLevel());
        }
        return comp.getDefaultTargetLevel();
    }

    @Transactional
    public CompetencyDto createCompetency(@Valid CreateCompetencyRequest request, Long actorId) {
        CompetencyCategoryEntity category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "CATEGORY_NOT_FOUND", "Competency category not found."));
        String code = request.code().trim().toUpperCase();
        if (competencyRepository.findByCode(code).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "COMPETENCY_EXISTS", "A competency with this code already exists.");
        }
        CompetencyEntity entity = new CompetencyEntity();
        entity.setCategoryId(category.getId());
        entity.setCode(code);
        entity.setName(request.name().trim());
        entity.setDescription(request.description());
        entity.setDefaultTargetLevel(request.defaultTargetLevel());
        entity.setIllustrative(true);
        entity.setActive(true);
        entity = competencyRepository.save(entity);
        auditService.record(actorId, "COMPETENCY_CREATED", "COMPETENCY", String.valueOf(entity.getId()), "Created " + entity.getName());
        return new CompetencyDto(entity.getId(), category.getId(), category.getCode(), category.getName(),
                entity.getCode(), entity.getName(), entity.getDescription(), entity.getDefaultTargetLevel(),
                entity.isIllustrative(), entity.isActive());
    }

    @Transactional
    public CompetencyDto updateCompetency(Long id, @Valid UpdateCompetencyRequest request, Long actorId) {
        CompetencyEntity entity = competencyRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COMPETENCY_NOT_FOUND", "Competency not found."));
        entity.setName(request.name().trim());
        entity.setDescription(request.description());
        entity.setDefaultTargetLevel(request.defaultTargetLevel());
        entity.setActive(request.active());
        entity = competencyRepository.save(entity);
        CompetencyCategoryEntity cat = categoryRepository.findById(entity.getCategoryId()).orElse(null);
        auditService.record(actorId, "COMPETENCY_UPDATED", "COMPETENCY", String.valueOf(id), "Updated " + entity.getName());
        return new CompetencyDto(entity.getId(), entity.getCategoryId(),
                cat != null ? cat.getCode() : "GENERAL", cat != null ? cat.getName() : "General",
                entity.getCode(), entity.getName(), entity.getDescription(), entity.getDefaultTargetLevel(),
                entity.isIllustrative(), entity.isActive());
    }

    @Transactional
    public void upsertRoleTarget(@Valid RoleTargetRequest request, Long actorId) {
        CompetencyEntity comp = competencyRepository.findById(request.competencyId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COMPETENCY_NOT_FOUND", "Competency not found."));
        RoleCompetencyTargetEntity target = roleTargetRepository
                .findByJobRoleIgnoreCaseAndCompetencyId(request.jobRole().trim(), comp.getId())
                .orElseGet(() -> {
                    RoleCompetencyTargetEntity created = new RoleCompetencyTargetEntity();
                    created.setJobRole(request.jobRole().trim());
                    created.setCompetencyId(comp.getId());
                    return created;
                });
        target.setTargetLevel(request.targetLevel());
        target.setUpdatedAt(Instant.now());
        roleTargetRepository.save(target);
        auditService.record(actorId, "ROLE_TARGET_UPDATED", "ROLE_TARGET", target.getJobRole(),
                comp.getCode() + " target set to level " + request.targetLevel());
    }

    public record CategoryDto(Long id, String code, String name, String description, int displayOrder, boolean illustrative) {}
    public record CompetencyDto(Long id, Long categoryId, String categoryCode, String categoryName, String code, String name,
                                String description, int defaultTargetLevel, boolean illustrative, boolean active) {}
    public record FrameworkResponse(List<CategoryDto> categories, List<CompetencyDto> competencies) {}
    public record CompetencyGapDto(
            Long competencyId, String competencyCode, String competencyName, String categoryName,
            double latestAssessmentScore, Double validatedEvidenceScore, double combinedScore,
            int currentLevel, String currentLevelLabel, int targetLevel, String targetLevelLabel,
            int gapLevels, boolean provisional, String evidenceSource, String suggestedAction, Instant updatedAt
    ) {}
    public record CreateCompetencyRequest(
            @NotNull Long categoryId, @NotBlank @Size(max = 64) String code, @NotBlank @Size(max = 150) String name,
            @Size(max = 1000) String description, @Min(1) @Max(5) int defaultTargetLevel
    ) {}
    public record UpdateCompetencyRequest(
            @NotBlank @Size(max = 150) String name, @Size(max = 1000) String description,
            @Min(1) @Max(5) int defaultTargetLevel, boolean active
    ) {}
    public record RoleTargetRequest(@NotBlank @Size(max = 150) String jobRole, @NotNull Long competencyId, @Min(1) @Max(5) int targetLevel) {}
}
