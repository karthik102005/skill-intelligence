package in.gov.mospi.skillintelligence.competency;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class CompetencyController {

    private final CompetencyService competencyService;

    public CompetencyController(CompetencyService competencyService) {
        this.competencyService = competencyService;
    }

    @GetMapping("/api/v1/competencies")
    public ResponseEntity<CompetencyService.FrameworkResponse> listFramework() {
        return ResponseEntity.ok(competencyService.listFramework());
    }

    @GetMapping("/api/v1/competencies/gaps")
    public ResponseEntity<List<CompetencyService.CompetencyGapDto>> getGaps() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(competencyService.getLearnerGaps(user));
    }

    @PostMapping("/api/v1/admin/competencies")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<CompetencyService.CompetencyDto> createCompetency(
            @Valid @RequestBody CompetencyService.CreateCompetencyRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(competencyService.createCompetency(request, actor.userId()));
    }

    @PutMapping("/api/v1/admin/competencies/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<CompetencyService.CompetencyDto> updateCompetency(
            @PathVariable Long id,
            @Valid @RequestBody CompetencyService.UpdateCompetencyRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(competencyService.updateCompetency(id, request, actor.userId()));
    }

    @PutMapping("/api/v1/admin/competencies/role-targets")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<Void> upsertRoleTarget(
            @Valid @RequestBody CompetencyService.RoleTargetRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        competencyService.upsertRoleTarget(request, actor.userId());
        return ResponseEntity.noContent().build();
    }
}
