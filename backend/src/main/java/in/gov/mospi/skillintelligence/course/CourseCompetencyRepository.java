package in.gov.mospi.skillintelligence.course;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseCompetencyRepository extends JpaRepository<CourseCompetencyEntity, Long> {
    List<CourseCompetencyEntity> findByCourseId(Long courseId);
}
