package in.gov.mospi.skillintelligence.assessment;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "assessment_responses")
public class AssessmentResponseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "attempt_id", nullable = false)
    private Long attemptId;

    @Column(name = "question_id", nullable = false)
    private Long questionId;

    @Column(name = "selected_option_index", nullable = false)
    private int selectedOptionIndex;

    @Column(nullable = false)
    private boolean correct;

    @Column(name = "score_awarded", nullable = false, precision = 5, scale = 2)
    private BigDecimal scoreAwarded;

    public Long getId() { return id; }
    public Long getAttemptId() { return attemptId; }
    public void setAttemptId(Long attemptId) { this.attemptId = attemptId; }
    public Long getQuestionId() { return questionId; }
    public void setQuestionId(Long questionId) { this.questionId = questionId; }
    public int getSelectedOptionIndex() { return selectedOptionIndex; }
    public void setSelectedOptionIndex(int selectedOptionIndex) { this.selectedOptionIndex = selectedOptionIndex; }
    public boolean isCorrect() { return correct; }
    public void setCorrect(boolean correct) { this.correct = correct; }
    public BigDecimal getScoreAwarded() { return scoreAwarded; }
    public void setScoreAwarded(BigDecimal scoreAwarded) { this.scoreAwarded = scoreAwarded; }
}
