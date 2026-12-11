package in.gov.mospi.skillintelligence.assessment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssessmentQuestionRepository extends JpaRepository<AssessmentQuestionEntity, Long> {
    List<AssessmentQuestionEntity> findByAssessmentIdOrderByDisplayOrderAscIdAsc(Long assessmentId);
    long countByAssessmentId(Long assessmentId);
}
