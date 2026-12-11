package in.gov.mospi.skillintelligence.quiz;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionDraftRepository extends JpaRepository<QuestionDraftEntity, Long> {
    List<QuestionDraftEntity> findByQuizIdAndReviewStatusOrderByIdAsc(Long quizId, String reviewStatus);
    List<QuestionDraftEntity> findByQuizIdOrderByIdAsc(Long quizId);
    List<QuestionDraftEntity> findByReviewStatusOrderByCreatedAtDesc(String reviewStatus);
    long countByReviewStatus(String reviewStatus);
}
