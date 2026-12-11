package in.gov.mospi.skillintelligence.competency;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompetencyEvidenceRepository extends JpaRepository<CompetencyEvidenceEntity, Long> {
    List<CompetencyEvidenceEntity> findByUserId(Long userId);
    Optional<CompetencyEvidenceEntity> findByUserIdAndCompetencyId(Long userId, Long competencyId);
}
