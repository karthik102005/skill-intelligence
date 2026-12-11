package in.gov.mospi.skillintelligence.integration;

import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class NsstaAdapter implements ExternalTrainingCatalogPort {

    private static final List<ExternalCourseDescriptor> SAMPLES = List.of(
            new ExternalCourseDescriptor(
                    "NSSTA-SAMPLE-01",
                    "Multi-Stage Survey Sampling & Estimation Workshop (Sample)",
                    "NSSTA (Illustrative Sample)",
                    "Survey Sampling",
                    "Intermediate",
                    true
            )
    );

    @Override
    public String providerKey() {
        return "NSSTA";
    }

    @Override
    public IntegrationStatus status() {
        return new IntegrationStatus(
                "NSSTA Training Ecosystem",
                "SAMPLE_ONLY",
                false,
                "Live integration requires official NSSTA training catalog endpoints, institutional registration, and approved schedule synchronization.",
                SAMPLES.size()
        );
    }

    @Override
    public List<ExternalCourseDescriptor> fetchSampleCatalog() {
        return SAMPLES;
    }
}
