package in.gov.mospi.skillintelligence.competency;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "competency_evidence")
public class CompetencyEvidenceEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "competency_id", nullable = false)
    private Long competencyId;

    @Column(name = "latest_assessment_score", nullable = false, precision = 5, scale = 2)
    private BigDecimal latestAssessmentScore = BigDecimal.ZERO;

    @Column(name = "validated_evidence_score", precision = 5, scale = 2)
    private BigDecimal validatedEvidenceScore;

    @Column(name = "combined_score", nullable = false, precision = 5, scale = 2)
    private BigDecimal combinedScore = BigDecimal.ZERO;

    @Column(name = "current_level", nullable = false)
    private int currentLevel = 1;

    @Column(name = "target_level", nullable = false)
    private int targetLevel = 3;

    @Column(name = "gap_levels", nullable = false)
    private int gapLevels = 0;

    @Column(nullable = false)
    private boolean provisional = true;

    @Column(name = "evidence_source", nullable = false, length = 120)
    private String evidenceSource = "ASSESSMENT_ONLY";

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getCompetencyId() { return competencyId; }
    public void setCompetencyId(Long competencyId) { this.competencyId = competencyId; }
    public BigDecimal getLatestAssessmentScore() { return latestAssessmentScore; }
    public void setLatestAssessmentScore(BigDecimal latestAssessmentScore) { this.latestAssessmentScore = latestAssessmentScore; }
    public BigDecimal getValidatedEvidenceScore() { return validatedEvidenceScore; }
    public void setValidatedEvidenceScore(BigDecimal validatedEvidenceScore) { this.validatedEvidenceScore = validatedEvidenceScore; }
    public BigDecimal getCombinedScore() { return combinedScore; }
    public void setCombinedScore(BigDecimal combinedScore) { this.combinedScore = combinedScore; }
    public int getCurrentLevel() { return currentLevel; }
    public void setCurrentLevel(int currentLevel) { this.currentLevel = currentLevel; }
    public int getTargetLevel() { return targetLevel; }
    public void setTargetLevel(int targetLevel) { this.targetLevel = targetLevel; }
    public int getGapLevels() { return gapLevels; }
    public void setGapLevels(int gapLevels) { this.gapLevels = gapLevels; }
    public boolean isProvisional() { return provisional; }
    public void setProvisional(boolean provisional) { this.provisional = provisional; }
    public String getEvidenceSource() { return evidenceSource; }
    public void setEvidenceSource(String evidenceSource) { this.evidenceSource = evidenceSource; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
