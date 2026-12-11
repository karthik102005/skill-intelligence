package in.gov.mospi.skillintelligence.common;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI skillIntelligenceOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Skill Intelligence API")
                        .version("v1")
                        .description("AI-enabled learning and competency intelligence API for India's Official Statistical System (illustrative sample framework)."));
    }
}
