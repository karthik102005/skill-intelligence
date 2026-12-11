package in.gov.mospi.skillintelligence.auth;

import in.gov.mospi.skillintelligence.common.AppProperties;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;
    private final AppProperties appProperties;
    private final GoogleIdentityVerifier googleIdentityVerifier;

    public AuthController(
            AuthService authService,
            AppProperties appProperties,
            GoogleIdentityVerifier googleIdentityVerifier
    ) {
        this.authService = authService;
        this.appProperties = appProperties;
        this.googleIdentityVerifier = googleIdentityVerifier;
    }

    @GetMapping("/csrf")
    public ResponseEntity<Map<String, String>> csrf(CsrfToken token) {
        return ResponseEntity.ok(Map.of("token", token.getToken()));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody AuthService.RegisterRequest request,
            @RequestHeader(value = "X-Client-Type", required = false) String clientType,
            HttpServletResponse response
    ) {
        AuthService.SessionResult result = authService.registerLearner(request, clientType);
        return buildAuthResponse(HttpStatus.CREATED, result, clientType, response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody AuthService.LoginRequest request,
            @RequestHeader(value = "X-Client-Type", required = false) String clientType,
            HttpServletResponse response
    ) {
        AuthService.SessionResult result = authService.login(request, clientType);
        return buildAuthResponse(HttpStatus.OK, result, clientType, response);
    }

    @PostMapping("/google")
    public ResponseEntity<AuthResponse> google(
            @Valid @RequestBody GoogleAuthRequest request,
            @RequestHeader(value = "X-Client-Type", required = false) String clientType,
            HttpServletResponse response
    ) {
        GoogleIdentityVerifier.GoogleIdentity identity = googleIdentityVerifier.verify(request.idToken());
        AuthService.SessionResult result = authService.loginWithGoogle(identity, clientType);
        return buildAuthResponse(HttpStatus.OK, result, clientType, response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request, HttpServletResponse response) {
        var auth = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof AuthenticatedUser user) {
            authService.logout(user.sessionId());
        }
        ResponseCookie clearCookie = ResponseCookie.from(SessionAuthenticationFilter.SESSION_COOKIE_NAME, "")
                .httpOnly(true)
                .secure(appProperties.getSecurity().isCookieSecure())
                .sameSite("Lax")
                .path("/")
                .maxAge(0)
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE, clearCookie.toString());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public ResponseEntity<AuthService.UserSummaryDto> me() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(authService.currentUser(user));
    }

    private ResponseEntity<AuthResponse> buildAuthResponse(
            HttpStatus status,
            AuthService.SessionResult result,
            String clientType,
            HttpServletResponse response
    ) {
        boolean isMobile = "MOBILE".equalsIgnoreCase(clientType);
        if (!isMobile) {
            long maxAgeSeconds = Math.max(60, Duration.between(Instant.now(), result.expiresAt()).getSeconds());
            ResponseCookie cookie = ResponseCookie.from(SessionAuthenticationFilter.SESSION_COOKIE_NAME, result.rawToken())
                    .httpOnly(true)
                    .secure(appProperties.getSecurity().isCookieSecure())
                    .sameSite("Lax")
                    .path("/")
                    .maxAge(maxAgeSeconds)
                    .build();
            response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        }
        return ResponseEntity.status(status).body(new AuthResponse(
                result.user(),
                isMobile ? result.rawToken() : null,
                result.expiresAt()
        ));
    }

    public record AuthResponse(
            AuthService.UserSummaryDto user,
            String accessToken,
            Instant expiresAt
    ) {
    }

    public record GoogleAuthRequest(@NotBlank @Size(max = 8192) String idToken) {
    }
}
