package in.gov.mospi.skillintelligence.quiz;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @GetMapping("/api/v1/quizzes")
    public ResponseEntity<List<QuizService.QuizSummaryDto>> listPublishedQuizzes() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.listPublishedQuizzes(user));
    }

    @GetMapping("/api/v1/quizzes/{id}")
    public ResponseEntity<QuizService.QuizDetailLearnerDto> getPublishedQuiz(@PathVariable Long id) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.getPublishedQuizForLearner(id, user));
    }

    @PostMapping("/api/v1/quizzes/{id}/attempts")
    public ResponseEntity<QuizService.QuizAttemptResultDto> submitAttempt(
            @PathVariable Long id,
            @Valid @RequestBody QuizService.SubmitQuizRequest request
    ) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(quizService.submitQuizAttempt(id, request, user));
    }

    @GetMapping("/api/v1/quizzes/attempts/{attemptId}")
    public ResponseEntity<QuizService.QuizAttemptResultDto> getAttempt(@PathVariable Long attemptId) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.getQuizAttemptResult(attemptId, user));
    }

    @GetMapping("/api/v1/admin/quizzes")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<List<QuizService.QuizSummaryDto>> listAdminQuizzes() {
        return ResponseEntity.ok(quizService.listAllQuizzesForAdmin());
    }

    @PostMapping("/api/v1/admin/quizzes")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<QuizService.QuizSummaryDto> createQuiz(
            @Valid @RequestBody QuizService.CreateQuizRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(quizService.createQuiz(request, actor));
    }

    @PostMapping("/api/v1/admin/quizzes/{quizId}/generate-drafts")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<QuizService.AiGenerationResponseDto> generateDrafts(
            @PathVariable Long quizId,
            @Valid @RequestBody QuizService.GenerateDraftsRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.generateDraftQuestions(quizId, request, actor));
    }

    @PostMapping("/api/v1/admin/quizzes/{quizId}/drafts")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<QuizService.QuestionDraftDto> createManualDraft(
            @PathVariable Long quizId,
            @Valid @RequestBody QuizService.UpsertDraftRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(quizService.createManualDraft(quizId, request, actor));
    }

    @GetMapping("/api/v1/admin/question-drafts")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<List<QuizService.QuestionDraftDto>> listDrafts(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long quizId
    ) {
        return ResponseEntity.ok(quizService.listDrafts(status, quizId));
    }

    @PutMapping("/api/v1/admin/question-drafts/{draftId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<QuizService.QuestionDraftDto> updateDraft(
            @PathVariable Long draftId,
            @Valid @RequestBody QuizService.UpsertDraftRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.updateDraft(draftId, request, actor));
    }

    @PostMapping("/api/v1/admin/question-drafts/{draftId}/review")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<QuizService.QuestionDraftDto> reviewDraft(
            @PathVariable Long draftId,
            @Valid @RequestBody ReviewRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.reviewDraft(draftId, request.decision(), actor));
    }

    @PostMapping("/api/v1/admin/quizzes/{quizId}/publish")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<QuizService.QuizSummaryDto> publishQuiz(@PathVariable Long quizId) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(quizService.publishQuiz(quizId, actor));
    }

    public record ReviewRequest(@NotBlank String decision) {}
}
