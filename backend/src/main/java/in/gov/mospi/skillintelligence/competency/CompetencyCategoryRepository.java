package in.gov.mospi.skillintelligence.competency;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompetencyCategoryRepository extends JpaRepository<CompetencyCategoryEntity, Long> {
    List<CompetencyCategoryEntity> findAllByOrderByDisplayOrderAsc();
    Optional<CompetencyCategoryEntity> findByCode(String code);
}
