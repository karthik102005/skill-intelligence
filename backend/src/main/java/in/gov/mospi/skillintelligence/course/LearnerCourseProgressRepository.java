package in.gov.mospi.skillintelligence.course;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LearnerCourseProgressRepository extends JpaRepository<LearnerCourseProgressEntity, Long> {
    List<LearnerCourseProgressEntity> findByUserId(Long userId);
    Optional<LearnerCourseProgressEntity> findByUserIdAndCourseId(Long userId, Long courseId);
}
