package in.gov.mospi.skillintelligence.auth;

import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/users")
public class AdminUserController {

    private final AuthService authService;

    public AdminUserController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<List<AuthService.UserSummaryDto>> listUsers() {
        return ResponseEntity.ok(authService.listUsers());
    }

    @PatchMapping("/{userId}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AuthService.UserSummaryDto> updateRole(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateRoleRequest request
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(authService.updateUserRole(userId, request.role(), actor.userId()));
    }

    public record UpdateRoleRequest(@NotBlank String role) {
    }
}
