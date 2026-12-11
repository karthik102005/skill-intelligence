package in.gov.mospi.skillintelligence.quiz;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizAttemptRepository extends JpaRepository<QuizAttemptEntity, Long> {
    long countByQuizIdAndUserId(Long quizId, Long userId);
    List<QuizAttemptEntity> findByUserIdOrderBySubmittedAtDesc(Long userId);
}
