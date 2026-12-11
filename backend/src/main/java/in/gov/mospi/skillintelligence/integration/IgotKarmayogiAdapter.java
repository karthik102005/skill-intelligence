package in.gov.mospi.skillintelligence.integration;

import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class IgotKarmayogiAdapter implements ExternalTrainingCatalogPort {

    private static final List<ExternalCourseDescriptor> SAMPLES = List.of(
            new ExternalCourseDescriptor(
                    "IGOT-SAMPLE-01",
                    "Introduction to Official Statistical Quality Frameworks (Sample)",
                    "iGOT Karmayogi (Illustrative Sample)",
                    "Data Quality",
                    "Foundational",
                    true
            ),
            new ExternalCourseDescriptor(
                    "IGOT-SAMPLE-02",
                    "Digital Public Infrastructure & Open Data Standards (Sample)",
                    "iGOT Karmayogi (Illustrative Sample)",
                    "SDMX & Open Data",
                    "Intermediate",
                    true
            )
    );

    @Override
    public String providerKey() {
        return "IGOT_KARMAYOGI";
    }

    @Override
    public IntegrationStatus status() {
        return new IntegrationStatus(
                "iGOT Karmayogi",
                "SAMPLE_ONLY",
                false,
                "Live integration requires official API documentation, authorized OAuth client credentials, scopes, sandbox onboarding, and organizational data-sharing approval.",
                SAMPLES.size()
        );
    }

    @Override
    public List<ExternalCourseDescriptor> fetchSampleCatalog() {
        return SAMPLES;
    }
}
