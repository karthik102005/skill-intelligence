package in.gov.mospi.skillintelligence.material;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LearningMaterialRepository extends JpaRepository<LearningMaterialEntity, Long> {
    List<LearningMaterialEntity> findAllByOrderByCreatedAtDesc();
}
