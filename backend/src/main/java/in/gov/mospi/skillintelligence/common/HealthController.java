package in.gov.mospi.skillintelligence.common;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;
import java.sql.Connection;
import java.time.Instant;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {

    private final DataSource dataSource;
    private final AppProperties appProperties;

    public HealthController(DataSource dataSource, AppProperties appProperties) {
        this.dataSource = dataSource;
        this.appProperties = appProperties;
    }

    @GetMapping
    public ResponseEntity<HealthDto> health() {
        String dbState = checkDatabase();
        String overall = "UP".equals(dbState) ? "UP" : "DEGRADED";
        return ResponseEntity.ok(new HealthDto(
                overall,
                "skill-intelligence-backend",
                Instant.now(),
                dbState,
                appProperties.getAi().isConfigured() ? "CONFIGURED" : "NOT_CONFIGURED"
        ));
    }

    private String checkDatabase() {
        try (Connection conn = dataSource.getConnection()) {
            return conn.isValid(2) ? "UP" : "DOWN";
        } catch (Exception ex) {
            return "NOT_CONFIGURED";
        }
    }

    public record HealthDto(
            String status,
            String service,
            Instant timestamp,
            String database,
            String aiProvider
    ) {
    }
}
