package in.gov.mospi.skillintelligence.course;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AuditService;
import in.gov.mospi.skillintelligence.competency.CompetencyEntity;
import in.gov.mospi.skillintelligence.competency.CompetencyRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final CourseCompetencyRepository courseCompetencyRepository;
    private final CoursePrerequisiteRepository prerequisiteRepository;
    private final LearnerCourseProgressRepository progressRepository;
    private final CompetencyRepository competencyRepository;
    private final AuditService auditService;
    private final ObjectMapper objectMapper;

    public CourseService(
            CourseRepository courseRepository,
            CourseCompetencyRepository courseCompetencyRepository,
            CoursePrerequisiteRepository prerequisiteRepository,
            LearnerCourseProgressRepository progressRepository,
            CompetencyRepository competencyRepository,
            AuditService auditService,
            ObjectMapper objectMapper
    ) {
        this.courseRepository = courseRepository;
        this.courseCompetencyRepository = courseCompetencyRepository;
        this.prerequisiteRepository = prerequisiteRepository;
        this.progressRepository = progressRepository;
        this.competencyRepository = competencyRepository;
        this.auditService = auditService;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public List<CourseDto> listPublishedCoursesForLearner(AuthenticatedUser principal) {
        List<CourseEntity> courses = courseRepository.findByStatusOrderByIdAsc("PUBLISHED");
        return mapCoursesWithProgress(courses, principal.userId());
    }

    @Transactional(readOnly = true)
    public CourseDto getPublishedCourseForLearner(Long courseId, AuthenticatedUser principal) {
        CourseEntity course = courseRepository.findById(courseId)
                .filter(c -> "PUBLISHED".equals(c.getStatus()) || principal.isAdminOrTrainer())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COURSE_NOT_FOUND", "Course not found."));
        return mapCoursesWithProgress(List.of(course), principal.userId()).getFirst();
    }

    @Transactional(readOnly = true)
    public List<CourseDto> listAllCoursesForAdmin() {
        return mapCoursesWithProgress(courseRepository.findAll(), null);
    }

    @Transactional
    public CourseDto togglePath(Long courseId, boolean inPath, AuthenticatedUser principal) {
        CourseEntity course = courseRepository.findById(courseId)
                .filter(c -> "PUBLISHED".equals(c.getStatus()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COURSE_NOT_FOUND", "Published course not found."));

        LearnerCourseProgressEntity progress = progressRepository
                .findByUserIdAndCourseId(principal.userId(), courseId)
                .orElseGet(() -> {
                    LearnerCourseProgressEntity created = new LearnerCourseProgressEntity();
                    created.setUserId(principal.userId());
                    created.setCourseId(courseId);
                    return created;
                });

        progress.setInPath(inPath);
        progress.setUpdatedAt(Instant.now());
        progressRepository.save(progress);
        return mapCoursesWithProgress(List.of(course), principal.userId()).getFirst();
    }

    @Transactional
    public CourseDto updateModuleProgress(Long courseId, List<Integer> completedModules, AuthenticatedUser principal) {
        CourseEntity course = courseRepository.findById(courseId)
                .filter(c -> "PUBLISHED".equals(c.getStatus()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COURSE_NOT_FOUND", "Published course not found."));

        int moduleCount = Math.max(1, course.getModuleCount());
        List<Integer> normalized = completedModules == null ? List.of() : completedModules.stream()
                .filter(m -> m != null && m >= 0 && m < moduleCount)
                .distinct()
                .sorted()
                .toList();

        int percent = (int) Math.round((normalized.size() * 100.0) / moduleCount);
        LearnerCourseProgressEntity progress = progressRepository
                .findByUserIdAndCourseId(principal.userId(), courseId)
                .orElseGet(() -> {
                    LearnerCourseProgressEntity created = new LearnerCourseProgressEntity();
                    created.setUserId(principal.userId());
                    created.setCourseId(courseId);
                    return created;
                });

        progress.setInPath(true);
        progress.setCompletedModulesJson(objectMapper.writeValueAsString(normalized));
        progress.setProgressPercent(percent);
        progress.setCompletedAt(percent == 100 ? Instant.now() : null);
        progress.setUpdatedAt(Instant.now());
        progressRepository.save(progress);
        return mapCoursesWithProgress(List.of(course), principal.userId()).getFirst();
    }

    @Transactional
    public CourseDto createCourse(@Valid CreateCourseRequest request, Long actorId) {
        String code = request.code().trim().toUpperCase();
        if (courseRepository.findByCode(code).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "COURSE_EXISTS", "Course code already exists.");
        }
        CourseEntity entity = new CourseEntity();
        entity.setCode(code);
        entity.setTitle(request.title().trim());
        entity.setSummary(request.summary());
        entity.setProvider(request.provider().trim());
        entity.setLevel(request.level().trim());
        entity.setDurationMinutes(request.durationMinutes());
        entity.setDeliveryMode(request.deliveryMode() != null ? request.deliveryMode().trim() : "Self-paced online");
        entity.setCatalogueSource("SAMPLE_CATALOGUE");
        entity.setExternalUrl(request.externalUrl());
        entity.setModuleCount(Math.max(1, request.moduleCount()));
        entity.setStatus("DRAFT");
        entity.setIllustrative(true);
        entity = courseRepository.save(entity);

        if (request.competencyIds() != null) {
            for (Long compId : request.competencyIds()) {
                if (competencyRepository.existsById(compId)) {
                    CourseCompetencyEntity link = new CourseCompetencyEntity();
                    link.setCourseId(entity.getId());
                    link.setCompetencyId(compId);
                    link.setRelevanceWeight(BigDecimal.ONE);
                    courseCompetencyRepository.save(link);
                }
            }
        }
        auditService.record(actorId, "COURSE_CREATED", "COURSE", String.valueOf(entity.getId()), "Created " + entity.getTitle());
        return mapCoursesWithProgress(List.of(entity), null).getFirst();
    }

    @Transactional
    public CourseDto updateCourseStatus(Long courseId, String status, Long actorId) {
        String normalized = status.trim().toUpperCase();
        if (!List.of("DRAFT", "PUBLISHED").contains(normalized)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_STATUS", "Status must be DRAFT or PUBLISHED.");
        }
        CourseEntity entity = courseRepository.findById(courseId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COURSE_NOT_FOUND", "Course not found."));
        entity.setStatus(normalized);
        entity.setUpdatedAt(Instant.now());
        entity = courseRepository.save(entity);
        auditService.record(actorId, "COURSE_STATUS_UPDATED", "COURSE", String.valueOf(courseId), "Status changed to " + normalized);
        return mapCoursesWithProgress(List.of(entity), null).getFirst();
    }

    private List<CourseDto> mapCoursesWithProgress(List<CourseEntity> courses, Long userId) {
        Map<Long, CompetencyEntity> compMap = competencyRepository.findAll().stream()
                .collect(Collectors.toMap(CompetencyEntity::getId, Function.identity()));

        Map<Long, LearnerCourseProgressEntity> progressMap = userId == null
                ? Map.of()
                : progressRepository.findByUserId(userId).stream()
                        .collect(Collectors.toMap(LearnerCourseProgressEntity::getCourseId, Function.identity()));

        return courses.stream().map(c -> {
            List<CourseCompetencyDto> comps = courseCompetencyRepository.findByCourseId(c.getId()).stream()
                    .map(cc -> {
                        CompetencyEntity comp = compMap.get(cc.getCompetencyId());
                        return comp == null ? null : new CourseCompetencyDto(
                                comp.getId(),
                                comp.getName(),
                                cc.getRelevanceWeight().doubleValue()
                        );
                    })
                    .filter(Objects::nonNull)
                    .toList();

            List<Long> prereqs = prerequisiteRepository.findByCourseId(c.getId()).stream()
                    .map(CoursePrerequisiteEntity::getPrerequisiteCourseId)
                    .toList();

            LearnerCourseProgressEntity prog = progressMap.get(c.getId());
            List<Integer> completedModules = prog == null ? List.of() : parseIntList(prog.getCompletedModulesJson());
            return new CourseDto(
                    c.getId(),
                    c.getCode(),
                    c.getTitle(),
                    c.getSummary(),
                    c.getProvider(),
                    c.getLevel(),
                    c.getDurationMinutes(),
                    c.getDeliveryMode(),
                    c.getCatalogueSource(),
                    c.getExternalUrl(),
                    c.getModuleCount(),
                    c.getStatus(),
                    c.isIllustrative(),
                    comps,
                    prereqs,
                    prog != null && prog.isInPath(),
                    completedModules,
                    prog != null ? prog.getProgressPercent() : 0,
                    prog != null ? prog.getCompletedAt() : null
            );
        }).toList();
    }

    private List<Integer> parseIntList(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception ex) {
            return List.of();
        }
    }

    public record CourseCompetencyDto(Long id, String name, double relevanceWeight) {}
    public record CourseDto(
            Long id, String code, String title, String summary, String provider, String level,
            int durationMinutes, String deliveryMode, String catalogueSource, String externalUrl,
            int moduleCount, String status, boolean illustrative, List<CourseCompetencyDto> competencies,
            List<Long> prerequisiteIds, boolean inPath, List<Integer> completedModules, int progressPercent,
            Instant completedAt
    ) {}
    public record CreateCourseRequest(
            @NotBlank @Size(max = 64) String code,
            @NotBlank @Size(max = 200) String title,
            @Size(max = 1000) String summary,
            @NotBlank @Size(max = 150) String provider,
            @NotBlank @Size(max = 32) String level,
            @Min(10) int durationMinutes,
            @Size(max = 64) String deliveryMode,
            @Size(max = 500) String externalUrl,
            @Min(1) int moduleCount,
            List<Long> competencyIds
    ) {}
}
