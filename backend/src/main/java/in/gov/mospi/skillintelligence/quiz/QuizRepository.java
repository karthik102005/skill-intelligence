package in.gov.mospi.skillintelligence.quiz;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizRepository extends JpaRepository<QuizEntity, Long> {
    List<QuizEntity> findByStatusOrderByIdAsc(String status);
}
