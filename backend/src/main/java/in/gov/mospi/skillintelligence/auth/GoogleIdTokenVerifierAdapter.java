package in.gov.mospi.skillintelligence.auth;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.security.GeneralSecurityException;
import java.util.List;
import java.util.Locale;

@Component
public class GoogleIdTokenVerifierAdapter implements GoogleIdentityVerifier {

    private static final Logger LOGGER = LoggerFactory.getLogger(GoogleIdTokenVerifierAdapter.class);

    private final GoogleIdTokenVerifier verifier;
    private final String hostedDomain;

    public GoogleIdTokenVerifierAdapter(AppProperties appProperties) {
        this(createVerifier(appProperties), appProperties.getSecurity().getGoogleHostedDomain());
    }

    GoogleIdTokenVerifierAdapter(GoogleIdTokenVerifier verifier, String hostedDomain) {
        this.verifier = verifier;
        this.hostedDomain = hostedDomain == null ? "" : hostedDomain.trim().toLowerCase(Locale.ROOT);
    }

    private static GoogleIdTokenVerifier createVerifier(AppProperties appProperties) {
        AppProperties.Security security = appProperties.getSecurity();
        List<String> clientIds = security.getGoogleClientIds();
        List<String> audiences = clientIds == null ? List.of() : clientIds.stream()
                .filter(clientId -> clientId != null && !clientId.isBlank())
                .map(String::trim)
                .toList();
        return audiences.isEmpty()
                ? null
                : new GoogleIdTokenVerifier.Builder(new NetHttpTransport(), GsonFactory.getDefaultInstance())
                        .setAudience(audiences)
                        .build();
    }

    @Override
    public GoogleIdentity verify(String idToken) {
        if (verifier == null) {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "GOOGLE_AUTH_NOT_CONFIGURED",
                    "Google sign-in is not configured on this server.");
        }

        GoogleIdToken googleIdToken;
        try {
            googleIdToken = GoogleIdToken.parse(verifier.getJsonFactory(), idToken);
        } catch (IOException | IllegalArgumentException exception) {
            throw invalidIdentity();
        }

        try {
            if (!verifier.verify(googleIdToken)) {
                throw invalidIdentity();
            }
            GoogleIdToken.Payload payload = googleIdToken.getPayload();
            String email = payload.getEmail();
            if (!Boolean.TRUE.equals(payload.getEmailVerified())
                    || email == null
                    || email.isBlank()
                    || email.length() > 255
                    || !email.contains("@")) {
                throw invalidIdentity();
            }

            if (!hostedDomain.isEmpty()) {
                String verifiedDomain = payload.getHostedDomain();
                if (!hostedDomain.equalsIgnoreCase(verifiedDomain)
                        || !email.toLowerCase(Locale.ROOT).endsWith("@" + hostedDomain)) {
                    throw invalidIdentity();
                }
            }

            Object nameClaim = payload.get("name");
            String name = nameClaim instanceof String value ? value : null;
            return new GoogleIdentity(email, name);
        } catch (IOException | GeneralSecurityException exception) {
            LOGGER.warn("Google ID token verification could not be completed", exception);
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "GOOGLE_VERIFICATION_UNAVAILABLE",
                    "Google sign-in verification is temporarily unavailable.");
        }
    }

    private ApiException invalidIdentity() {
        return new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_GOOGLE_TOKEN",
                "Google could not verify this sign-in. Please try again.");
    }
}
