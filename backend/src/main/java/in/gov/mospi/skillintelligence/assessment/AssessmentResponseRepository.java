package in.gov.mospi.skillintelligence.assessment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssessmentResponseRepository extends JpaRepository<AssessmentResponseEntity, Long> {
    List<AssessmentResponseEntity> findByAttemptId(Long attemptId);
}
