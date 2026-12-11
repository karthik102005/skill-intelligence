package in.gov.mospi.skillintelligence.integration;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/integrations")
public class IntegrationController {

    private final List<ExternalTrainingCatalogPort> adapters;

    public IntegrationController(List<ExternalTrainingCatalogPort> adapters) {
        this.adapters = adapters;
    }

    @GetMapping("/status")
    public ResponseEntity<List<ExternalTrainingCatalogPort.IntegrationStatus>> status() {
        return ResponseEntity.ok(adapters.stream().map(ExternalTrainingCatalogPort::status).toList());
    }

    @GetMapping("/samples")
    public ResponseEntity<List<ExternalTrainingCatalogPort.ExternalCourseDescriptor>> samples() {
        return ResponseEntity.ok(adapters.stream()
                .flatMap(a -> a.fetchSampleCatalog().stream())
                .toList());
    }
}
