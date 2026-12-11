package in.gov.mospi.skillintelligence.integration;

import java.util.List;

public interface ExternalTrainingCatalogPort {

    String providerKey();

    IntegrationStatus status();

    List<ExternalCourseDescriptor> fetchSampleCatalog();

    record IntegrationStatus(
            String provider,
            String mode,
            boolean liveIntegration,
            String requirementsSummary,
            int sampleItemCount
    ) {}

    record ExternalCourseDescriptor(
            String externalCode,
            String title,
            String provider,
            String competencyHint,
            String level,
            boolean illustrativeSample
    ) {}
}
