package in.gov.mospi.skillintelligence.common;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class AppPropertiesTest {

    @Test
    void aiRemainsDisabledUntilLocalProviderIsExplicitlyEnabled() {
        AppProperties.Ai ai = new AppProperties.Ai();
        ai.setProvider("ollama");
        ai.setModel("qwen3.5:4b");

        assertFalse(ai.isConfigured());
    }

    @Test
    void reportsConfiguredWhenOllamaIsExplicitlyEnabled() {
        AppProperties.Ai ai = new AppProperties.Ai();
        ai.setEnabled(true);
        ai.setProvider("ollama");
        ai.setModel("qwen3.5:4b");

        assertTrue(ai.isConfigured());
    }

    @Test
    void doesNotEnableUnknownProviders() {
        AppProperties.Ai ai = new AppProperties.Ai();
        ai.setEnabled(true);
        ai.setProvider("unknown");
        ai.setModel("test-model");

        assertFalse(ai.isConfigured());
    }
}
