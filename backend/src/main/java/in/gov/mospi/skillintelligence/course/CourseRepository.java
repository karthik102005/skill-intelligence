package in.gov.mospi.skillintelligence.course;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<CourseEntity, Long> {
    List<CourseEntity> findByStatusOrderByIdAsc(String status);
    Optional<CourseEntity> findByCode(String code);
}
