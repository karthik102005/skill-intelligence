package in.gov.mospi.skillintelligence.quiz;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import in.gov.mospi.skillintelligence.common.AuditService;
import in.gov.mospi.skillintelligence.competency.CompetencyService;
import in.gov.mospi.skillintelligence.material.DisabledOrConfiguredQuestionGenerationService;
import in.gov.mospi.skillintelligence.material.LearningMaterialEntity;
import in.gov.mospi.skillintelligence.material.LearningMaterialRepository;
import in.gov.mospi.skillintelligence.material.QuestionGenerationService;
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

@Service
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuestionDraftRepository draftRepository;
    private final QuizAttemptRepository attemptRepository;
    private final QuizResponseRepository responseRepository;
    private final LearningMaterialRepository materialRepository;
    private final DisabledOrConfiguredQuestionGenerationService generationService;
    private final CompetencyService competencyService;
    private final AppProperties appProperties;
    private final AuditService auditService;
    private final ObjectMapper objectMapper;

    public QuizService(
            QuizRepository quizRepository,
            QuestionDraftRepository draftRepository,
            QuizAttemptRepository attemptRepository,
            QuizResponseRepository responseRepository,
            LearningMaterialRepository materialRepository,
            DisabledOrConfiguredQuestionGenerationService generationService,
            CompetencyService competencyService,
            AppProperties appProperties,
            AuditService auditService,
            ObjectMapper objectMapper
    ) {
        this.quizRepository = quizRepository;
        this.draftRepository = draftRepository;
        this.attemptRepository = attemptRepository;
        this.responseRepository = responseRepository;
        this.materialRepository = materialRepository;
        this.generationService = generationService;
        this.competencyService = competencyService;
        this.appProperties = appProperties;
        this.auditService = auditService;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public List<QuizSummaryDto> listPublishedQuizzes(AuthenticatedUser principal) {
        return quizRepository.findByStatusOrderByIdAsc("PUBLISHED").stream()
                .map(q -> toSummary(q, principal.userId(), true))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<QuizSummaryDto> listAllQuizzesForAdmin() {
        return quizRepository.findAll().stream()
                .map(q -> toSummary(q, null, false))
                .toList();
    }

    @Transactional(readOnly = true)
    public QuizDetailLearnerDto getPublishedQuizForLearner(Long quizId, AuthenticatedUser principal) {
        QuizEntity quiz = quizRepository.findById(quizId)
                .filter(q -> "PUBLISHED".equals(q.getStatus()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_FOUND", "Published quiz not found."));

        List<QuestionDraftEntity> approved = draftRepository.findByQuizIdAndReviewStatusOrderByIdAsc(quizId, "APPROVED");
        if (approved.isEmpty()) {
            throw new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_READY", "This quiz has no approved questions.");
        }

        int used = (int) attemptRepository.countByQuizIdAndUserId(quizId, principal.userId());
        List<QuizQuestionLearnerDto> questions = approved.stream()
                .map(d -> new QuizQuestionLearnerDto(d.getId(), d.getStem(), parseOptions(d.getOptionsJson())))
                .toList();

        return new QuizDetailLearnerDto(
                quiz.getId(),
                quiz.getTitle(),
                quiz.getDescription(),
                quiz.getVersion(),
                quiz.getPassThresholdPercent(),
                quiz.getMaxAttempts(),
                used,
                questions
        );
    }

    @Transactional
    public QuizAttemptResultDto submitQuizAttempt(Long quizId, @Valid SubmitQuizRequest request, AuthenticatedUser principal) {
        QuizEntity quiz = quizRepository.findById(quizId)
                .filter(q -> "PUBLISHED".equals(q.getStatus()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_FOUND", "Published quiz not found."));

        long used = attemptRepository.countByQuizIdAndUserId(quizId, principal.userId());
        if (quiz.getMaxAttempts() > 0 && used >= quiz.getMaxAttempts()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "MAX_ATTEMPTS_REACHED",
                    "Maximum allowed attempts (" + quiz.getMaxAttempts() + ") reached for this quiz.");
        }

        List<QuestionDraftEntity> questions = draftRepository.findByQuizIdAndReviewStatusOrderByIdAsc(quizId, "APPROVED");
        if (questions.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "QUIZ_EMPTY", "Quiz has no approved questions.");
        }

        Map<Long, Integer> answerMap = new HashMap<>();
        Set<Long> questionIds = questions.stream().map(QuestionDraftEntity::getId).collect(java.util.stream.Collectors.toSet());
        for (QuizAnswerItem item : request.answers()) {
            if (!questionIds.contains(item.questionId())
                    || answerMap.putIfAbsent(item.questionId(), item.selectedOptionIndex()) != null) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_ANSWER",
                        "Please provide exactly one valid answer for every question.");
            }
        }

        for (QuestionDraftEntity q : questions) {
            Integer chosen = answerMap.get(q.getId());
            List<String> opts = parseOptions(q.getOptionsJson());
            if (chosen == null || chosen < 0 || chosen >= opts.size()) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_ANSWER", "Please answer every quiz question.");
            }
        }

        int correctCount = 0;
        List<QuizAttemptItemDto> resultItems = new ArrayList<>();
        for (QuestionDraftEntity q : questions) {
            int chosen = answerMap.get(q.getId());
            boolean correct = chosen == q.getCorrectOptionIndex();
            if (correct) correctCount++;
            resultItems.add(new QuizAttemptItemDto(
                    q.getId(),
                    q.getStem(),
                    parseOptions(q.getOptionsJson()),
                    chosen,
                    q.getCorrectOptionIndex(),
                    correct,
                    q.getExplanation(),
                    q.getSourceEvidence()
            ));
        }

        double scorePercent = Math.round(((correctCount * 100.0) / questions.size()) * 100.0) / 100.0;
        boolean passed = scorePercent >= quiz.getPassThresholdPercent();

        QuizAttemptEntity attempt = new QuizAttemptEntity();
        attempt.setQuizId(quiz.getId());
        attempt.setQuizVersion(quiz.getVersion());
        attempt.setUserId(principal.userId());
        attempt.setScorePercent(BigDecimal.valueOf(scorePercent).setScale(2, RoundingMode.HALF_UP));
        attempt.setPassed(passed);
        attempt.setTotalQuestions(questions.size());
        attempt.setCorrectCount(correctCount);
        attempt.setSnapshotJson(objectMapper.writeValueAsString(resultItems));
        attempt = attemptRepository.save(attempt);
        Long attemptId = attempt.getId();

        List<QuizResponseEntity> responses = resultItems.stream().map(item -> {
            QuizResponseEntity r = new QuizResponseEntity();
            r.setAttemptId(attemptId);
            r.setQuestionId(item.questionId());
            r.setSelectedOptionIndex(item.selectedOptionIndex());
            r.setCorrect(item.correct());
            return r;
        }).toList();
        responseRepository.saveAll(responses);

        if (quiz.getCompetencyId() != null) {
            competencyService.recordValidatedQuizEvidence(principal.userId(), quiz.getCompetencyId(), scorePercent);
        }

        return new QuizAttemptResultDto(
                attempt.getId(),
                quiz.getId(),
                quiz.getTitle(),
                attempt.getQuizVersion(),
                scorePercent,
                passed,
                questions.size(),
                correctCount,
                attempt.getSubmittedAt(),
                resultItems
        );
    }

    @Transactional(readOnly = true)
    public QuizAttemptResultDto getQuizAttemptResult(Long attemptId, AuthenticatedUser principal) {
        QuizAttemptEntity attempt = attemptRepository.findById(attemptId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ATTEMPT_NOT_FOUND", "Quiz attempt not found."));
        if (!attempt.getUserId().equals(principal.userId()) && !principal.isAdminOrTrainer()) {
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "You do not have access to this quiz attempt.");
        }
        QuizEntity quiz = quizRepository.findById(attempt.getQuizId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_FOUND", "Quiz not found."));
        List<QuizAttemptItemDto> items;
        try {
            items = objectMapper.readValue(attempt.getSnapshotJson(), new TypeReference<>() {});
        } catch (Exception ex) {
            items = List.of();
        }
        return new QuizAttemptResultDto(
                attempt.getId(),
                quiz.getId(),
                quiz.getTitle(),
                attempt.getQuizVersion(),
                attempt.getScorePercent().doubleValue(),
                attempt.isPassed(),
                attempt.getTotalQuestions(),
                attempt.getCorrectCount(),
                attempt.getSubmittedAt(),
                items
        );
    }

    @Transactional
    public QuizSummaryDto createQuiz(@Valid CreateQuizRequest request, AuthenticatedUser actor) {
        QuizEntity quiz = new QuizEntity();
        quiz.setTitle(request.title().trim());
        quiz.setDescription(request.description());
        quiz.setCourseId(request.courseId());
        quiz.setCompetencyId(request.competencyId());
        quiz.setMaxAttempts(request.maxAttempts() > 0 ? request.maxAttempts() : 3);
        quiz.setPassThresholdPercent(request.passThresholdPercent() > 0 ? request.passThresholdPercent() : 70);
        quiz.setStatus("DRAFT");
        quiz.setVersion(1);
        quiz.setCreatedBy(actor.userId());
        quiz = quizRepository.save(quiz);
        auditService.record(actor.userId(), "QUIZ_CREATED", "QUIZ", String.valueOf(quiz.getId()), "Created " + quiz.getTitle());
        return toSummary(quiz, null, false);
    }

    @Transactional
    public AiGenerationResponseDto generateDraftQuestions(
            Long quizId,
            @Valid GenerateDraftsRequest request,
            AuthenticatedUser actor
    ) {
        QuizEntity quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_FOUND", "Quiz not found."));
        LearningMaterialEntity material = materialRepository.findById(request.materialId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "MATERIAL_NOT_FOUND", "Learning material not found."));
        if (material.getExtractedText() == null || material.getExtractedText().isBlank()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "NO_EXTRACTED_TEXT",
                    "This material has no extracted text available for question generation.");
        }

        int boundedCount = Math.max(1, Math.min(appProperties.getAi().getMaxQuestionsPerRequest(), request.questionCount()));
        QuestionGenerationService.QuestionGenerationResult result = generationService.generateQuestions(
                material.getExtractedText(),
                new QuestionGenerationService.QuestionGenerationRequest(
                        material.getId(), quiz.getCompetencyId(), request.topicHint(), boundedCount
                )
        );

        if (!result.providerConfigured()) {
            return new AiGenerationResponseDto("NOT_CONFIGURED", result.message(), List.of());
        }

        List<QuestionGenerationService.GeneratedQuestionCandidate> valid = generationService.validateCandidates(result.candidates());
        List<QuestionDraftDto> saved = new ArrayList<>();
        for (QuestionGenerationService.GeneratedQuestionCandidate c : valid) {
            QuestionDraftEntity entity = new QuestionDraftEntity();
            entity.setMaterialId(material.getId());
            entity.setQuizId(quiz.getId());
            entity.setCompetencyId(quiz.getCompetencyId());
            entity.setStem(c.stem().trim());
            entity.setOptionsJson(objectMapper.writeValueAsString(c.options()));
            entity.setCorrectOptionIndex(c.correctOptionIndex());
            entity.setExplanation(c.explanation());
            entity.setSourceEvidence(c.sourceEvidence());
            entity.setProviderName(result.providerName());
            entity.setModelName(result.modelName());
            entity.setReviewStatus("PENDING_REVIEW");
            saved.add(toDraftDto(draftRepository.save(entity)));
        }

        auditService.record(actor.userId(), "AI_DRAFTS_GENERATED", "QUIZ", String.valueOf(quizId),
                "Generated " + saved.size() + " draft questions");
        return new AiGenerationResponseDto("CONFIGURED", result.message(), saved);
    }

    @Transactional
    public QuestionDraftDto createManualDraft(Long quizId, @Valid UpsertDraftRequest request, AuthenticatedUser actor) {
        QuizEntity quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_FOUND", "Quiz not found."));
        validateDraftOptions(request.options(), request.correctOptionIndex());

        QuestionDraftEntity entity = new QuestionDraftEntity();
        entity.setQuizId(quiz.getId());
        entity.setMaterialId(request.materialId());
        entity.setCompetencyId(request.competencyId() != null ? request.competencyId() : quiz.getCompetencyId());
        entity.setStem(request.stem().trim());
        entity.setOptionsJson(objectMapper.writeValueAsString(request.options()));
        entity.setCorrectOptionIndex(request.correctOptionIndex());
        entity.setExplanation(request.explanation());
        entity.setSourceEvidence(request.sourceEvidence());
        entity.setProviderName("TRAINER_AUTHORED");
        entity.setReviewStatus("PENDING_REVIEW");
        entity = draftRepository.save(entity);
        auditService.record(actor.userId(), "DRAFT_CREATED", "QUESTION_DRAFT", String.valueOf(entity.getId()), "Created manual draft");
        return toDraftDto(entity);
    }

    @Transactional(readOnly = true)
    public List<QuestionDraftDto> listDrafts(String status, Long quizId) {
        List<QuestionDraftEntity> entities;
        if (quizId != null) {
            entities = draftRepository.findByQuizIdOrderByIdAsc(quizId);
        } else if (status != null && !status.isBlank()) {
            entities = draftRepository.findByReviewStatusOrderByCreatedAtDesc(status.trim().toUpperCase());
        } else {
            entities = draftRepository.findAll();
        }
        return entities.stream().map(this::toDraftDto).toList();
    }

    @Transactional
    public QuestionDraftDto updateDraft(Long draftId, @Valid UpsertDraftRequest request, AuthenticatedUser actor) {
        QuestionDraftEntity entity = draftRepository.findById(draftId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "DRAFT_NOT_FOUND", "Question draft not found."));
        validateDraftOptions(request.options(), request.correctOptionIndex());

        entity.setStem(request.stem().trim());
        entity.setOptionsJson(objectMapper.writeValueAsString(request.options()));
        entity.setCorrectOptionIndex(request.correctOptionIndex());
        entity.setExplanation(request.explanation());
        entity.setSourceEvidence(request.sourceEvidence());
        entity.setReviewStatus("PENDING_REVIEW");
        entity.setReviewedBy(null);
        entity.setReviewedAt(null);
        entity = draftRepository.save(entity);
        auditService.record(actor.userId(), "DRAFT_EDITED", "QUESTION_DRAFT", String.valueOf(draftId), "Edited draft content");
        return toDraftDto(entity);
    }

    @Transactional
    public QuestionDraftDto reviewDraft(Long draftId, String decision, AuthenticatedUser actor) {
        QuestionDraftEntity entity = draftRepository.findById(draftId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "DRAFT_NOT_FOUND", "Question draft not found."));
        String normalized = decision.trim().toUpperCase();
        String targetStatus = switch (normalized) {
            case "APPROVE", "APPROVED" -> "APPROVED";
            case "REJECT", "REJECTED" -> "REJECTED";
            default -> throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_DECISION", "Decision must be APPROVE or REJECT.");
        };
        entity.setReviewStatus(targetStatus);
        entity.setReviewedBy(actor.userId());
        entity.setReviewedAt(Instant.now());
        entity = draftRepository.save(entity);
        auditService.record(actor.userId(), "DRAFT_REVIEWED", "QUESTION_DRAFT", String.valueOf(draftId), "Marked " + targetStatus);
        return toDraftDto(entity);
    }

    @Transactional
    public QuizSummaryDto publishQuiz(Long quizId, AuthenticatedUser actor) {
        QuizEntity quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "QUIZ_NOT_FOUND", "Quiz not found."));

        List<QuestionDraftEntity> approved = draftRepository.findByQuizIdAndReviewStatusOrderByIdAsc(quizId, "APPROVED");
        if (approved.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "NO_APPROVED_QUESTIONS",
                    "Cannot publish quiz without at least one human-approved question.");
        }

        if ("PUBLISHED".equals(quiz.getStatus())) {
            quiz.setVersion(quiz.getVersion() + 1);
        }
        quiz.setStatus("PUBLISHED");
        quiz.setPublishedAt(Instant.now());
        quiz = quizRepository.save(quiz);
        auditService.record(actor.userId(), "QUIZ_PUBLISHED", "QUIZ", String.valueOf(quizId),
                "Published v" + quiz.getVersion() + " with " + approved.size() + " approved questions");
        return toSummary(quiz, null, false);
    }

    private void validateDraftOptions(List<String> options, int correctIndex) {
        if (options == null || options.size() < 2 || options.size() > 6) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_OPTIONS", "Questions must have 2 to 6 options.");
        }
        if (correctIndex < 0 || correctIndex >= options.size()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_OPTION_INDEX", "Correct option index out of range.");
        }
    }

    private QuizSummaryDto toSummary(QuizEntity q, Long userId, boolean approvedOnlyCount) {
        int qCount = approvedOnlyCount
                ? draftRepository.findByQuizIdAndReviewStatusOrderByIdAsc(q.getId(), "APPROVED").size()
                : draftRepository.findByQuizIdOrderByIdAsc(q.getId()).size();
        int used = userId == null ? 0 : (int) attemptRepository.countByQuizIdAndUserId(q.getId(), userId);
        return new QuizSummaryDto(
                q.getId(),
                q.getCourseId(),
                q.getCompetencyId(),
                q.getTitle(),
                q.getDescription(),
                q.getVersion(),
                q.getStatus(),
                q.getMaxAttempts(),
                q.getPassThresholdPercent(),
                qCount,
                used,
                q.getPublishedAt()
        );
    }

    private QuestionDraftDto toDraftDto(QuestionDraftEntity d) {
        return new QuestionDraftDto(
                d.getId(),
                d.getMaterialId(),
                d.getQuizId(),
                d.getCompetencyId(),
                d.getStem(),
                parseOptions(d.getOptionsJson()),
                d.getCorrectOptionIndex(),
                d.getExplanation(),
                d.getSourceEvidence(),
                d.getProviderName(),
                d.getModelName(),
                d.getReviewStatus(),
                d.getCreatedAt()
        );
    }

    private List<String> parseOptions(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception ex) {
            return List.of();
        }
    }

    public record QuizSummaryDto(Long id, Long courseId, Long competencyId, String title, String description,
                                 int version, String status, int maxAttempts, int passThresholdPercent,
                                 int questionCount, int attemptsUsed, Instant publishedAt) {}
    public record QuizQuestionLearnerDto(Long id, String stem, List<String> options) {}
    public record QuizDetailLearnerDto(Long id, String title, String description, int version,
                                       int passThresholdPercent, int maxAttempts, int attemptsUsed,
                                       List<QuizQuestionLearnerDto> questions) {}
    public record QuizAnswerItem(@NotNull Long questionId, @Min(0) int selectedOptionIndex) {}
    public record SubmitQuizRequest(@NotEmpty List<@Valid QuizAnswerItem> answers) {}
    public record QuizAttemptItemDto(Long questionId, String stem, List<String> options, int selectedOptionIndex,
                                     int correctOptionIndex, boolean correct, String explanation, String sourceEvidence) {}
    public record QuizAttemptResultDto(Long attemptId, Long quizId, String quizTitle, int quizVersion,
                                       double scorePercent, boolean passed, int totalQuestions, int correctCount,
                                       Instant submittedAt, List<QuizAttemptItemDto> items) {}
    public record CreateQuizRequest(@NotBlank @Size(max = 200) String title, @Size(max = 1000) String description,
                                    Long courseId, Long competencyId, int maxAttempts, int passThresholdPercent) {}
    public record GenerateDraftsRequest(@NotNull Long materialId, String topicHint, @Min(1) @Max(15) int questionCount) {}
    public record UpsertDraftRequest(Long materialId, Long competencyId, @NotBlank String stem,
                                     @Size(min = 2, max = 6) List<@NotBlank String> options,
                                     @Min(0) int correctOptionIndex, String explanation, String sourceEvidence) {}
    public record QuestionDraftDto(Long id, Long materialId, Long quizId, Long competencyId, String stem,
                                   List<String> options, int correctOptionIndex, String explanation,
                                   String sourceEvidence, String providerName, String modelName,
                                   String reviewStatus, Instant createdAt) {}
    public record AiGenerationResponseDto(String providerStatus, String message, List<QuestionDraftDto> drafts) {}
}
