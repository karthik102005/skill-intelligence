package in.gov.mospi.skillintelligence.competency;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompetencyRepository extends JpaRepository<CompetencyEntity, Long> {
    List<CompetencyEntity> findByActiveTrueOrderByIdAsc();
    Optional<CompetencyEntity> findByCode(String code);
}
