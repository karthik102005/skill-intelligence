package in.gov.mospi.skillintelligence.assessment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssessmentAttemptRepository extends JpaRepository<AssessmentAttemptEntity, Long> {
    List<AssessmentAttemptEntity> findByUserIdOrderBySubmittedAtDesc(Long userId);
}
