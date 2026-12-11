package in.gov.mospi.skillintelligence.auth;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AuthSessionRepository extends JpaRepository<AuthSessionEntity, Long> {
    Optional<AuthSessionEntity> findByTokenHash(String tokenHash);
    List<AuthSessionEntity> findByUserIdAndRevokedAtIsNull(Long userId);
}
