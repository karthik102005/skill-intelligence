package in.gov.mospi.skillintelligence.auth;

public record AuthenticatedUser(
        Long userId,
        String email,
        String role,
        Long sessionId
) {
    public boolean isAdminOrTrainer() {
        return "ADMIN".equals(role) || "TRAINER".equals(role);
    }

    public boolean isAdmin() {
        return "ADMIN".equals(role);
    }
}
