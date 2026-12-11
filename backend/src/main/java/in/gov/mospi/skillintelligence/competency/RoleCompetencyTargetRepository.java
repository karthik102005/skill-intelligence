package in.gov.mospi.skillintelligence.competency;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RoleCompetencyTargetRepository extends JpaRepository<RoleCompetencyTargetEntity, Long> {
    List<RoleCompetencyTargetEntity> findByJobRoleIgnoreCase(String jobRole);
    Optional<RoleCompetencyTargetEntity> findByJobRoleIgnoreCaseAndCompetencyId(String jobRole, Long competencyId);
}
