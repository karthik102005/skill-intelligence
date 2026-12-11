package in.gov.mospi.skillintelligence.assessment;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class AssessmentController {

    private final AssessmentService assessmentService;

    public AssessmentController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @GetMapping("/api/v1/assessments")
    public ResponseEntity<List<AssessmentService.AssessmentSummaryDto>> listAssessments() {
        return ResponseEntity.ok(assessmentService.listActiveAssessments());
    }

    @GetMapping("/api/v1/assessments/{id}")
    public ResponseEntity<AssessmentService.AssessmentDetailLearnerDto> getAssessment(@PathVariable Long id) {
        return ResponseEntity.ok(assessmentService.getAssessmentForLearner(id));
    }

    @PostMapping("/api/v1/assessments/{id}/attempts")
    public ResponseEntity<AssessmentService.AssessmentAttemptResultDto> submitAttempt(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentService.SubmitAssessmentRequest request
    ) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(assessmentService.submitAttempt(id, request, user));
    }

    @GetMapping("/api/v1/assessments/attempts")
    public ResponseEntity<List<AssessmentService.AttemptSummaryDto>> myAttempts() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(assessmentService.getMyAttempts(user));
    }

    @GetMapping("/api/v1/assessments/attempts/{attemptId}")
    public ResponseEntity<AssessmentService.AssessmentAttemptResultDto> getAttemptResult(@PathVariable Long attemptId) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(assessmentService.getAttemptResult(attemptId, user));
    }

    @PostMapping("/api/v1/admin/assessments")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<AssessmentService.AssessmentSummaryDto> createAssessment(
            @Valid @RequestBody AssessmentService.CreateAssessmentRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(assessmentService.createAssessment(request, actor.userId()));
    }

    @PostMapping("/api/v1/admin/assessments/{id}/questions")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<Void> addQuestion(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentService.CreateQuestionRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        assessmentService.addQuestion(id, request, actor.userId());
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
