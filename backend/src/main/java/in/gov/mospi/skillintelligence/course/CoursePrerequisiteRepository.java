package in.gov.mospi.skillintelligence.course;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CoursePrerequisiteRepository extends JpaRepository<CoursePrerequisiteEntity, Long> {
    List<CoursePrerequisiteEntity> findByCourseId(Long courseId);
}
