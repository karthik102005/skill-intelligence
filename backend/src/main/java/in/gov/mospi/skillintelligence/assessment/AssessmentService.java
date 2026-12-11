package in.gov.mospi.skillintelligence.assessment;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AuditService;
import in.gov.mospi.skillintelligence.competency.CompetencyEntity;
import in.gov.mospi.skillintelligence.competency.CompetencyRepository;
import in.gov.mospi.skillintelligence.competency.CompetencyService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final AssessmentQuestionRepository questionRepository;
    private final AssessmentAttemptRepository attemptRepository;
    private final AssessmentResponseRepository responseRepository;
    private final CompetencyRepository competencyRepository;
    private final CompetencyService competencyService;
    private final AuditService auditService;
    private final ObjectMapper objectMapper;

    public AssessmentService(
            AssessmentRepository assessmentRepository,
            AssessmentQuestionRepository questionRepository,
            AssessmentAttemptRepository attemptRepository,
            AssessmentResponseRepository responseRepository,
            CompetencyRepository competencyRepository,
            CompetencyService competencyService,
            AuditService auditService,
            ObjectMapper objectMapper
    ) {
        this.assessmentRepository = assessmentRepository;
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
        this.responseRepository = responseRepository;
        this.competencyRepository = competencyRepository;
        this.competencyService = competencyService;
        this.auditService = auditService;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public List<AssessmentSummaryDto> listActiveAssessments() {
        return assessmentRepository.findByActiveTrueOrderByIdAsc().stream()
                .map(a -> new AssessmentSummaryDto(
                        a.getId(),
                        a.getCode(),
                        a.getTitle(),
                        a.getDescription(),
                        a.getVersion(),
                        (int) questionRepository.countByAssessmentId(a.getId())
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public AssessmentDetailLearnerDto getAssessmentForLearner(Long assessmentId) {
        AssessmentEntity assessment = assessmentRepository.findById(assessmentId)
                .filter(AssessmentEntity::isActive)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ASSESSMENT_NOT_FOUND", "Assessment not found."));

        Map<Long, String> compNames = competencyRepository.findAll().stream()
                .collect(Collectors.toMap(CompetencyEntity::getId, CompetencyEntity::getName));

        List<AssessmentQuestionLearnerDto> questions = questionRepository
                .findByAssessmentIdOrderByDisplayOrderAscIdAsc(assessmentId)
                .stream()
                .map(q -> new AssessmentQuestionLearnerDto(
                        q.getId(),
                        q.getCompetencyId(),
                        compNames.getOrDefault(q.getCompetencyId(), "General"),
                        q.getStem(),
                        parseOptions(q.getOptionsJson()),
                        q.getDifficultyLevel(),
                        q.getDisplayOrder()
                ))
                .toList();

        return new AssessmentDetailLearnerDto(
                assessment.getId(),
                assessment.getCode(),
                assessment.getTitle(),
                assessment.getDescription(),
                assessment.getVersion(),
                questions
        );
    }

    @Transactional
    public AssessmentAttemptResultDto submitAttempt(
            Long assessmentId,
            @Valid SubmitAssessmentRequest request,
            AuthenticatedUser principal
    ) {
        AssessmentEntity assessment = assessmentRepository.findById(assessmentId)
                .filter(AssessmentEntity::isActive)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ASSESSMENT_NOT_FOUND", "Assessment not found."));

        List<AssessmentQuestionEntity> questions = questionRepository.findByAssessmentIdOrderByDisplayOrderAscIdAsc(assessmentId);
        if (questions.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "ASSESSMENT_EMPTY", "This assessment has no questions yet.");
        }

        Map<Long, Integer> answerByQuestion = new HashMap<>();
        Set<Long> questionIds = questions.stream().map(AssessmentQuestionEntity::getId).collect(Collectors.toSet());
        for (AnswerItem item : request.answers()) {
            if (!questionIds.contains(item.questionId())
                    || answerByQuestion.putIfAbsent(item.questionId(), item.selectedOptionIndex()) != null) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_ANSWER",
                        "Please provide exactly one valid answer for every question.");
            }
        }

        for (AssessmentQuestionEntity q : questions) {
            Integer chosen = answerByQuestion.get(q.getId());
            List<String> opts = parseOptions(q.getOptionsJson());
            if (chosen == null || chosen < 0 || chosen >= opts.size()) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_ANSWER",
                        "Please provide a valid answer for every question.");
            }
        }

        int correctCount = 0;
        Map<Long, int[]> compTotals = new LinkedHashMap<>();

        AssessmentAttemptEntity attempt = new AssessmentAttemptEntity();
        attempt.setUserId(principal.userId());
        attempt.setAssessmentId(assessment.getId());
        attempt.setAssessmentVersion(assessment.getVersion());
        attempt.setOverallScore(BigDecimal.ZERO);
        attempt = attemptRepository.save(attempt);

        List<AssessmentResponseEntity> responses = new ArrayList<>();
        for (AssessmentQuestionEntity q : questions) {
            int chosen = answerByQuestion.get(q.getId());
            boolean isCorrect = chosen == q.getCorrectOptionIndex();
            if (isCorrect) correctCount++;

            int[] stats = compTotals.computeIfAbsent(q.getCompetencyId(), k -> new int[2]);
            stats[0] += isCorrect ? 1 : 0;
            stats[1] += 1;

            AssessmentResponseEntity resp = new AssessmentResponseEntity();
            resp.setAttemptId(attempt.getId());
            resp.setQuestionId(q.getId());
            resp.setSelectedOptionIndex(chosen);
            resp.setCorrect(isCorrect);
            resp.setScoreAwarded(isCorrect ? BigDecimal.valueOf(100) : BigDecimal.ZERO);
            responses.add(resp);
        }
        responseRepository.saveAll(responses);

        double overallPercent = (correctCount * 100.0) / questions.size();
        attempt.setOverallScore(BigDecimal.valueOf(overallPercent).setScale(2, RoundingMode.HALF_UP));
        attempt = attemptRepository.save(attempt);

        for (Map.Entry<Long, int[]> entry : compTotals.entrySet()) {
            double compScore = (entry.getValue()[0] * 100.0) / entry.getValue()[1];
            competencyService.recordAssessmentScore(principal.userId(), entry.getKey(), compScore);
        }

        return buildAttemptResult(attempt, assessment, questions, responses);
    }

    @Transactional(readOnly = true)
    public AssessmentAttemptResultDto getAttemptResult(Long attemptId, AuthenticatedUser principal) {
        AssessmentAttemptEntity attempt = attemptRepository.findById(attemptId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ATTEMPT_NOT_FOUND", "Assessment attempt not found."));
        if (!attempt.getUserId().equals(principal.userId()) && !principal.isAdminOrTrainer()) {
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "You do not have access to this attempt.");
        }
        AssessmentEntity assessment = assessmentRepository.findById(attempt.getAssessmentId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ASSESSMENT_NOT_FOUND", "Assessment not found."));
        List<AssessmentQuestionEntity> questions = questionRepository.findByAssessmentIdOrderByDisplayOrderAscIdAsc(assessment.getId());
        List<AssessmentResponseEntity> responses = responseRepository.findByAttemptId(attemptId);
        return buildAttemptResult(attempt, assessment, questions, responses);
    }

    @Transactional(readOnly = true)
    public List<AttemptSummaryDto> getMyAttempts(AuthenticatedUser principal) {
        Map<Long, String> titles = assessmentRepository.findAll().stream()
                .collect(Collectors.toMap(AssessmentEntity::getId, AssessmentEntity::getTitle));
        return attemptRepository.findByUserIdOrderBySubmittedAtDesc(principal.userId()).stream()
                .map(a -> new AttemptSummaryDto(
                        a.getId(),
                        a.getAssessmentId(),
                        titles.getOrDefault(a.getAssessmentId(), "Assessment"),
                        a.getAssessmentVersion(),
                        a.getOverallScore().doubleValue(),
                        a.getSubmittedAt()
                ))
                .toList();
    }

    @Transactional
    public AssessmentSummaryDto createAssessment(@Valid CreateAssessmentRequest request, Long actorId) {
        String code = request.code().trim().toUpperCase();
        if (assessmentRepository.findByCode(code).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "ASSESSMENT_EXISTS", "Assessment code already exists.");
        }
        AssessmentEntity entity = new AssessmentEntity();
        entity.setCode(code);
        entity.setTitle(request.title().trim());
        entity.setDescription(request.description());
        entity.setVersion(1);
        entity.setActive(true);
        entity = assessmentRepository.save(entity);
        auditService.record(actorId, "ASSESSMENT_CREATED", "ASSESSMENT", String.valueOf(entity.getId()), "Created " + entity.getTitle());
        return new AssessmentSummaryDto(entity.getId(), entity.getCode(), entity.getTitle(), entity.getDescription(), entity.getVersion(), 0);
    }

    @Transactional
    public void addQuestion(Long assessmentId, @Valid CreateQuestionRequest request, Long actorId) {
        AssessmentEntity assessment = assessmentRepository.findById(assessmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ASSESSMENT_NOT_FOUND", "Assessment not found."));
        competencyRepository.findById(request.competencyId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COMPETENCY_NOT_FOUND", "Competency not found."));
        if (request.correctOptionIndex() < 0 || request.correctOptionIndex() >= request.options().size()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_OPTION_INDEX", "Correct option index out of range.");
        }

        AssessmentQuestionEntity q = new AssessmentQuestionEntity();
        q.setAssessmentId(assessment.getId());
        q.setCompetencyId(request.competencyId());
        q.setStem(request.stem().trim());
        q.setOptionsJson(objectMapper.writeValueAsString(request.options()));
        q.setCorrectOptionIndex(request.correctOptionIndex());
        q.setExplanation(request.explanation());
        q.setDifficultyLevel(request.difficultyLevel());
        q.setDisplayOrder((int) questionRepository.countByAssessmentId(assessmentId) + 1);
        questionRepository.save(q);

        assessment.setVersion(assessment.getVersion() + 1);
        assessmentRepository.save(assessment);
        auditService.record(actorId, "ASSESSMENT_QUESTION_ADDED", "ASSESSMENT", String.valueOf(assessmentId), "Added question and bumped version");
    }

    private AssessmentAttemptResultDto buildAttemptResult(
            AssessmentAttemptEntity attempt,
            AssessmentEntity assessment,
            List<AssessmentQuestionEntity> questions,
            List<AssessmentResponseEntity> responses
    ) {
        Map<Long, String> compNames = competencyRepository.findAll().stream()
                .collect(Collectors.toMap(CompetencyEntity::getId, CompetencyEntity::getName));
        Map<Long, AssessmentQuestionEntity> questionMap = questions.stream()
                .collect(Collectors.toMap(AssessmentQuestionEntity::getId, Function.identity()));

        int correctCount = (int) responses.stream().filter(AssessmentResponseEntity::isCorrect).count();
        List<AssessmentQuestionResultDto> items = responses.stream()
                .map(r -> {
                    AssessmentQuestionEntity q = questionMap.get(r.getQuestionId());
                    if (q == null) return null;
                    return new AssessmentQuestionResultDto(
                            q.getId(),
                            compNames.getOrDefault(q.getCompetencyId(), "General"),
                            q.getStem(),
                            parseOptions(q.getOptionsJson()),
                            r.getSelectedOptionIndex(),
                            q.getCorrectOptionIndex(),
                            r.isCorrect(),
                            q.getExplanation()
                    );
                })
                .filter(Objects::nonNull)
                .toList();

        return new AssessmentAttemptResultDto(
                attempt.getId(),
                assessment.getId(),
                assessment.getTitle(),
                attempt.getAssessmentVersion(),
                attempt.getOverallScore().doubleValue(),
                correctCount,
                items.size(),
                attempt.getSubmittedAt(),
                items
        );
    }

    private List<String> parseOptions(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception ex) {
            return List.of();
        }
    }

    public record AssessmentSummaryDto(Long id, String code, String title, String description, int version, int questionCount) {}
    public record AssessmentQuestionLearnerDto(Long id, Long competencyId, String competencyName, String stem,
                                               List<String> options, int difficultyLevel, int displayOrder) {}
    public record AssessmentDetailLearnerDto(Long id, String code, String title, String description, int version,
                                             List<AssessmentQuestionLearnerDto> questions) {}
    public record AnswerItem(@NotNull Long questionId, @Min(0) int selectedOptionIndex) {}
    public record SubmitAssessmentRequest(@NotEmpty List<@Valid AnswerItem> answers) {}
    public record AssessmentQuestionResultDto(Long questionId, String competencyName, String stem, List<String> options,
                                              int selectedOptionIndex, int correctOptionIndex, boolean correct, String explanation) {}
    public record AssessmentAttemptResultDto(Long attemptId, Long assessmentId, String assessmentTitle, int assessmentVersion,
                                             double overallScore, int correctCount, int totalQuestions, Instant submittedAt,
                                             List<AssessmentQuestionResultDto> questionResults) {}
    public record AttemptSummaryDto(Long attemptId, Long assessmentId, String assessmentTitle, int assessmentVersion,
                                    double overallScore, Instant submittedAt) {}
    public record CreateAssessmentRequest(@NotBlank @Size(max = 64) String code, @NotBlank @Size(max = 200) String title,
                                          @Size(max = 1000) String description) {}
    public record CreateQuestionRequest(@NotNull Long competencyId, @NotBlank String stem,
                                        @Size(min = 2, max = 6) List<@NotBlank String> options,
                                        @Min(0) int correctOptionIndex, String explanation,
                                        @Min(1) @Max(5) int difficultyLevel) {}
}
