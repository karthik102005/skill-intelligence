package in.gov.mospi.skillintelligence.competency;

import in.gov.mospi.skillintelligence.common.AppProperties;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Component
public class ScoringPolicy {

    private final AppProperties appProperties;

    public ScoringPolicy(AppProperties appProperties) {
        this.appProperties = appProperties;
    }

    public ScoreCalculation computeScore(double assessmentScore, Double validatedEvidenceScore, int targetLevel) {
        double boundedAssessment = clampScore(assessmentScore);
        boolean provisional = validatedEvidenceScore == null;
        double combined;
        String source;

        if (provisional) {
            combined = boundedAssessment;
            source = "ASSESSMENT_ONLY";
        } else {
            double boundedEvidence = clampScore(validatedEvidenceScore);
            double wAssess = appProperties.getScoring().getAssessmentWeight();
            double wEvidence = appProperties.getScoring().getEvidenceWeight();
            double totalWeight = wAssess + wEvidence;
            if (totalWeight <= 0) {
                wAssess = 0.70;
                wEvidence = 0.30;
                totalWeight = 1.0;
            }
            combined = (boundedAssessment * (wAssess / totalWeight)) + (boundedEvidence * (wEvidence / totalWeight));
            source = "ASSESSMENT_AND_VALIDATED_QUIZ";
        }

        BigDecimal combinedRounded = BigDecimal.valueOf(combined).setScale(2, RoundingMode.HALF_UP);
        int currentLevel = scoreToLevel(combinedRounded.doubleValue());
        int normalizedTarget = Math.max(1, Math.min(5, targetLevel));
        int gap = Math.max(0, normalizedTarget - currentLevel);
        return new ScoreCalculation(
                BigDecimal.valueOf(boundedAssessment).setScale(2, RoundingMode.HALF_UP),
                validatedEvidenceScore == null ? null : BigDecimal.valueOf(clampScore(validatedEvidenceScore)).setScale(2, RoundingMode.HALF_UP),
                combinedRounded,
                currentLevel,
                normalizedTarget,
                gap,
                provisional,
                source
        );
    }

    public int scoreToLevel(double score) {
        if (score >= 85.0) return 5;
        if (score >= 70.0) return 4;
        if (score >= 50.0) return 3;
        if (score >= 25.0) return 2;
        return 1;
    }

    public String levelLabel(int level) {
        return switch (level) {
            case 1 -> "Awareness";
            case 2 -> "Basic";
            case 3 -> "Working Knowledge";
            case 4 -> "Proficient";
            case 5 -> "Advanced";
            default -> "Awareness";
        };
    }

    private static double clampScore(double score) {
        return Math.max(0.0, Math.min(100.0, score));
    }

    public record ScoreCalculation(
            BigDecimal assessmentScore,
            BigDecimal validatedEvidenceScore,
            BigDecimal combinedScore,
            int currentLevel,
            int targetLevel,
            int gapLevels,
            boolean provisional,
            String evidenceSource
    ) {
    }
}
