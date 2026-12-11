package in.gov.mospi.skillintelligence.common;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@ConfigurationProperties(prefix = "app")
public class AppProperties {

    private Security security = new Security();
    private Scoring scoring = new Scoring();
    private Storage storage = new Storage();
    private Ai ai = new Ai();

    public Security getSecurity() {
        return security;
    }

    public void setSecurity(Security security) {
        this.security = security;
    }

    public Scoring getScoring() {
        return scoring;
    }

    public void setScoring(Scoring scoring) {
        this.scoring = scoring;
    }

    public Storage getStorage() {
        return storage;
    }

    public void setStorage(Storage storage) {
        this.storage = storage;
    }

    public Ai getAi() {
        return ai;
    }

    public void setAi(Ai ai) {
        this.ai = ai;
    }

    public static class Security {
        private List<String> corsAllowedOrigins = List.of("http://localhost:5173");
        private boolean cookieSecure = false;
        private long sessionTtlMinutes = 480;
        private String tokenSecret = "";
        private int rateLimitAuthPerMinute = 20;
        private List<String> googleClientIds = List.of();
        private String googleHostedDomain = "";

        public List<String> getCorsAllowedOrigins() {
            return corsAllowedOrigins;
        }

        public void setCorsAllowedOrigins(List<String> corsAllowedOrigins) {
            this.corsAllowedOrigins = corsAllowedOrigins;
        }

        public boolean isCookieSecure() {
            return cookieSecure;
        }

        public void setCookieSecure(boolean cookieSecure) {
            this.cookieSecure = cookieSecure;
        }

        public long getSessionTtlMinutes() {
            return sessionTtlMinutes;
        }

        public void setSessionTtlMinutes(long sessionTtlMinutes) {
            this.sessionTtlMinutes = sessionTtlMinutes;
        }

        public String getTokenSecret() {
            return tokenSecret;
        }

        public void setTokenSecret(String tokenSecret) {
            this.tokenSecret = tokenSecret;
        }

        public int getRateLimitAuthPerMinute() {
            return rateLimitAuthPerMinute;
        }

        public void setRateLimitAuthPerMinute(int rateLimitAuthPerMinute) {
            this.rateLimitAuthPerMinute = rateLimitAuthPerMinute;
        }

        public List<String> getGoogleClientIds() {
            return googleClientIds;
        }

        public void setGoogleClientIds(List<String> googleClientIds) {
            this.googleClientIds = googleClientIds;
        }

        public String getGoogleHostedDomain() {
            return googleHostedDomain;
        }

        public void setGoogleHostedDomain(String googleHostedDomain) {
            this.googleHostedDomain = googleHostedDomain;
        }
    }

    public static class Scoring {
        private double assessmentWeight = 0.70;
        private double evidenceWeight = 0.30;

        public double getAssessmentWeight() {
            return assessmentWeight;
        }

        public void setAssessmentWeight(double assessmentWeight) {
            this.assessmentWeight = assessmentWeight;
        }

        public double getEvidenceWeight() {
            return evidenceWeight;
        }

        public void setEvidenceWeight(double evidenceWeight) {
            this.evidenceWeight = evidenceWeight;
        }
    }

    public static class Storage {
        private String uploadDir = "./uploads";
        private long maxFileBytes = 10_485_760L;
        private int maxPdfPages = 100;
        private int maxExtractedChars = 120_000;

        public String getUploadDir() {
            return uploadDir;
        }

        public void setUploadDir(String uploadDir) {
            this.uploadDir = uploadDir;
        }

        public long getMaxFileBytes() {
            return maxFileBytes;
        }

        public void setMaxFileBytes(long maxFileBytes) {
            this.maxFileBytes = maxFileBytes;
        }

        public int getMaxPdfPages() {
            return maxPdfPages;
        }

        public void setMaxPdfPages(int maxPdfPages) {
            this.maxPdfPages = maxPdfPages;
        }

        public int getMaxExtractedChars() {
            return maxExtractedChars;
        }

        public void setMaxExtractedChars(int maxExtractedChars) {
            this.maxExtractedChars = maxExtractedChars;
        }
    }

    public static class Ai {
        private boolean enabled;
        private String provider = "disabled";
        private String model = "qwen3.5:4b";
        private String ollamaBaseUrl = "http://127.0.0.1:11434";
        private int timeoutSeconds = 180;
        private int maxQuestionsPerRequest = 15;
        private int maxInputChars = 30_000;

        public boolean isEnabled() {
            return enabled;
        }

        public void setEnabled(boolean enabled) {
            this.enabled = enabled;
        }

        public String getProvider() {
            return provider;
        }

        public void setProvider(String provider) {
            this.provider = provider;
        }

        public String getModel() {
            return model;
        }

        public void setModel(String model) {
            this.model = model;
        }

        public String getOllamaBaseUrl() {
            return ollamaBaseUrl;
        }

        public void setOllamaBaseUrl(String ollamaBaseUrl) {
            this.ollamaBaseUrl = ollamaBaseUrl;
        }

        public int getTimeoutSeconds() {
            return timeoutSeconds;
        }

        public void setTimeoutSeconds(int timeoutSeconds) {
            this.timeoutSeconds = timeoutSeconds;
        }

        public int getMaxQuestionsPerRequest() {
            return maxQuestionsPerRequest;
        }

        public void setMaxQuestionsPerRequest(int maxQuestionsPerRequest) {
            this.maxQuestionsPerRequest = maxQuestionsPerRequest;
        }

        public int getMaxInputChars() {
            return maxInputChars;
        }

        public void setMaxInputChars(int maxInputChars) {
            this.maxInputChars = maxInputChars;
        }

        public boolean isConfigured() {
            return enabled
                    && provider != null
                    && !provider.isBlank()
                    && "ollama".equalsIgnoreCase(provider)
                    && model != null
                    && !model.isBlank()
                    && ollamaBaseUrl != null
                    && !ollamaBaseUrl.isBlank();
        }
    }
}
