package in.gov.mospi.skillintelligence.assessment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AssessmentRepository extends JpaRepository<AssessmentEntity, Long> {
    List<AssessmentEntity> findByActiveTrueOrderByIdAsc();
    Optional<AssessmentEntity> findByCode(String code);
}
