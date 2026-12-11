package in.gov.mospi.skillintelligence.recommendation;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping
    public ResponseEntity<List<RecommendationService.RecommendationDto>> getRecommendations(
            @RequestParam(defaultValue = "false") boolean includeCompleted
    ) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(recommendationService.recommendForLearner(user, includeCompleted));
    }
}
