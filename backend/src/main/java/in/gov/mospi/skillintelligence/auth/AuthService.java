package in.gov.mospi.skillintelligence.auth;

import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import in.gov.mospi.skillintelligence.common.AuditService;
import in.gov.mospi.skillintelligence.profile.EmployeeProfileEntity;
import in.gov.mospi.skillintelligence.profile.EmployeeProfileRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.List;
import java.util.Locale;

@Service
public class AuthService {

    private static final SecureRandom RANDOM = new SecureRandom();

    private final UserRepository userRepository;
    private final AuthSessionRepository sessionRepository;
    private final EmployeeProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppProperties appProperties;
    private final AuditService auditService;

    public AuthService(
            UserRepository userRepository,
            AuthSessionRepository sessionRepository,
            EmployeeProfileRepository profileRepository,
            PasswordEncoder passwordEncoder,
            AppProperties appProperties,
            AuditService auditService
    ) {
        this.userRepository = userRepository;
        this.sessionRepository = sessionRepository;
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
        this.appProperties = appProperties;
        this.auditService = auditService;
    }

    @Transactional
    public SessionResult registerLearner(@Valid RegisterRequest request, String clientType) {
        String normalizedEmail = request.email().trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ApiException(HttpStatus.CONFLICT, "EMAIL_EXISTS", "An account with this official email already exists.");
        }

        UserEntity user = new UserEntity();
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole("LEARNER");
        user.setActive(true);
        user = userRepository.save(user);

        EmployeeProfileEntity profile = new EmployeeProfileEntity();
        profile.setUserId(user.getId());
        profile.setFullName(request.fullName().trim());
        profile.setOfficialEmail(normalizedEmail);
        profile.setDepartment(request.department() != null ? request.department().trim() : null);
        profile.setDesignation(request.designation() != null ? request.designation().trim() : null);
        profile.setJobRole(request.jobRole() != null ? request.jobRole().trim() : "Statistical Officer");
        profileRepository.save(profile);

        auditService.record(user.getId(), "USER_REGISTERED", "USER", String.valueOf(user.getId()), "Learner registered");
        return issueSession(user, profile.getFullName(), clientType);
    }

    @Transactional
    public SessionResult login(@Valid LoginRequest request, String clientType) {
        String normalizedEmail = request.email().trim().toLowerCase(Locale.ROOT);
        UserEntity user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "Invalid email or password."));

        if (!user.isActive() || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "Invalid email or password.");
        }

        String fullName = profileRepository.findByUserId(user.getId())
                .map(EmployeeProfileEntity::getFullName)
                .orElse(user.getEmail());

        return issueSession(user, fullName, clientType);
    }

    @Transactional
    public SessionResult loginWithGoogle(GoogleIdentityVerifier.GoogleIdentity identity, String clientType) {
        String normalizedEmail = identity.email().trim().toLowerCase(Locale.ROOT);
        UserEntity user = userRepository.findByEmailIgnoreCase(normalizedEmail).orElse(null);
        if (user != null) {
            if (!user.isActive()) {
                throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_GOOGLE_ACCOUNT",
                        "This account is inactive. Contact an administrator.");
            }
            String fullName = profileRepository.findByUserId(user.getId())
                    .map(EmployeeProfileEntity::getFullName)
                    .orElse(identity.name() != null ? identity.name() : normalizedEmail);
            return issueSession(user, fullName, clientType);
        }

        String fullName = identity.name() == null ? "" : identity.name().trim();
        if (fullName.length() < 2 || fullName.length() > 150) {
            int emailSeparator = normalizedEmail.indexOf('@');
            fullName = emailSeparator > 0 ? normalizedEmail.substring(0, emailSeparator) : "";
        }
        if (fullName.length() < 2 || fullName.length() > 150) {
            fullName = "Google Learner";
        }

        byte[] passwordBytes = new byte[32];
        RANDOM.nextBytes(passwordBytes);
        UserEntity newUser = new UserEntity();
        newUser.setEmail(normalizedEmail);
        newUser.setPasswordHash(passwordEncoder.encode(Base64.getUrlEncoder().withoutPadding().encodeToString(passwordBytes)));
        newUser.setRole("LEARNER");
        newUser.setActive(true);
        newUser = userRepository.save(newUser);

        EmployeeProfileEntity profile = new EmployeeProfileEntity();
        profile.setUserId(newUser.getId());
        profile.setFullName(fullName);
        profile.setOfficialEmail(normalizedEmail);
        profile.setJobRole("Statistical Officer");
        profileRepository.save(profile);

        auditService.record(newUser.getId(), "USER_GOOGLE_REGISTERED", "USER",
                String.valueOf(newUser.getId()), "Learner registered through Google sign-in");
        return issueSession(newUser, fullName, clientType);
    }

    @Transactional
    public void logout(Long sessionId) {
        if (sessionId == null) {
            return;
        }
        sessionRepository.findById(sessionId).ifPresent(session -> {
            session.setRevokedAt(Instant.now());
            sessionRepository.save(session);
        });
    }

    @Transactional(readOnly = true)
    public UserSummaryDto currentUser(AuthenticatedUser principal) {
        UserEntity user = userRepository.findById(principal.userId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "User not found."));
        String fullName = profileRepository.findByUserId(user.getId())
                .map(EmployeeProfileEntity::getFullName)
                .orElse(user.getEmail());
        return new UserSummaryDto(user.getId(), user.getEmail(), user.getRole(), fullName, user.isActive());
    }

    @Transactional(readOnly = true)
    public List<UserSummaryDto> listUsers() {
        return userRepository.findAll().stream()
                .map(u -> {
                    String name = profileRepository.findByUserId(u.getId())
                            .map(EmployeeProfileEntity::getFullName)
                            .orElse(u.getEmail());
                    return new UserSummaryDto(u.getId(), u.getEmail(), u.getRole(), name, u.isActive());
                })
                .toList();
    }

    @Transactional
    public UserSummaryDto updateUserRole(Long targetUserId, String newRole, Long actorId) {
        String normalized = newRole.trim().toUpperCase(Locale.ROOT);
        if (!List.of("LEARNER", "TRAINER", "ADMIN").contains(normalized)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_ROLE", "Role must be LEARNER, TRAINER, or ADMIN.");
        }
        UserEntity user = userRepository.findById(targetUserId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "USER_NOT_FOUND", "User not found."));
        user.setRole(normalized);
        user.setUpdatedAt(Instant.now());
        userRepository.save(user);
        auditService.record(actorId, "USER_ROLE_UPDATED", "USER", String.valueOf(targetUserId), "Updated role to " + normalized);
        String name = profileRepository.findByUserId(user.getId())
                .map(EmployeeProfileEntity::getFullName)
                .orElse(user.getEmail());
        return new UserSummaryDto(user.getId(), user.getEmail(), user.getRole(), name, user.isActive());
    }

    private SessionResult issueSession(UserEntity user, String fullName, String clientType) {
        byte[] bytes = new byte[32];
        RANDOM.nextBytes(bytes);
        String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        Instant expiresAt = Instant.now().plus(appProperties.getSecurity().getSessionTtlMinutes(), ChronoUnit.MINUTES);
        AuthSessionEntity session = new AuthSessionEntity();
        session.setUserId(user.getId());
        session.setTokenHash(SessionAuthenticationFilter.sha256Hex(rawToken));
        session.setClientType("MOBILE".equalsIgnoreCase(clientType) ? "MOBILE_BEARER" : "WEB_COOKIE");
        session.setExpiresAt(expiresAt);
        sessionRepository.save(session);

        return new SessionResult(
                rawToken,
                expiresAt,
                new UserSummaryDto(user.getId(), user.getEmail(), user.getRole(), fullName, user.isActive())
        );
    }

    public record RegisterRequest(
            @NotBlank @Email @Size(max = 255) String email,
            @NotBlank @Size(min = 8, max = 128) String password,
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @Size(max = 150) String department,
            @Size(max = 150) String designation,
            @Size(max = 150) String jobRole
    ) {
    }

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password
    ) {
    }

    public record UserSummaryDto(
            Long id,
            String email,
            String role,
            String fullName,
            boolean active
    ) {
    }

    public record SessionResult(
            String rawToken,
            Instant expiresAt,
            UserSummaryDto user
    ) {
    }
}
