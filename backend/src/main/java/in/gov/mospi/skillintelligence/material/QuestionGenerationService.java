package in.gov.mospi.skillintelligence.material;

import java.util.List;

public interface QuestionGenerationService {

    QuestionGenerationResult generateQuestions(String extractedText, QuestionGenerationRequest request);

    record QuestionGenerationRequest(
            Long materialId,
            Long competencyId,
            String topicHint,
            int questionCount
    ) {}

    record GeneratedQuestionCandidate(
            String stem,
            List<String> options,
            int correctOptionIndex,
            String explanation,
            String sourceEvidence
    ) {}

    record QuestionGenerationResult(
            boolean providerConfigured,
            String providerName,
            String modelName,
            String message,
            List<GeneratedQuestionCandidate> candidates
    ) {}
}
