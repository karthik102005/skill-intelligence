package in.gov.mospi.skillintelligence.analytics;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/api/v1/analytics/learner")
    public ResponseEntity<AnalyticsService.LearnerAnalyticsDto> learnerAnalytics() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(analyticsService.getLearnerAnalytics(user));
    }

    @GetMapping("/api/v1/admin/analytics")
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    public ResponseEntity<AnalyticsService.AdminAnalyticsDto> adminAnalytics() {
        return ResponseEntity.ok(analyticsService.getAdminAggregateAnalytics());
    }
}
