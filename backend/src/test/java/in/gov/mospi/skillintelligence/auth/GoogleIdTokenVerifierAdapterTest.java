package in.gov.mospi.skillintelligence.auth;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.Base64;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class GoogleIdTokenVerifierAdapterTest {

    @Test
    void reportsWhenGoogleSignInHasNoConfiguredAudience() {
        ApiException error = assertThrows(ApiException.class,
                () -> new GoogleIdTokenVerifierAdapter(new AppProperties()).verify("any-token"));

        assertEquals("GOOGLE_AUTH_NOT_CONFIGURED", error.getCode());
    }

    @Test
    void acceptsOnlyVerifiedEmailAndConfiguredHostedDomain() throws Exception {
        TestVerifier verifier = new TestVerifier();

        GoogleIdentityVerifier.GoogleIdentity identity =
                new GoogleIdTokenVerifierAdapter(verifier, "example.gov.in").verify(token(
                        "\"email\":\"learner@example.gov.in\",\"email_verified\":true,"
                                + "\"hd\":\"example.gov.in\",\"name\":\"Test Learner\""
                ));

        assertEquals(new GoogleIdentityVerifier.GoogleIdentity("learner@example.gov.in", "Test Learner"), identity);
    }

    @Test
    void rejectsUnverifiedEmailAndWrongHostedDomain() throws Exception {
        TestVerifier verifier = new TestVerifier();

        GoogleIdTokenVerifierAdapter adapter = new GoogleIdTokenVerifierAdapter(verifier, "example.gov.in");
        assertThrows(ApiException.class, () -> adapter.verify(token(
                "\"email\":\"learner@example.gov.in\",\"email_verified\":false,"
                        + "\"hd\":\"example.gov.in\""
        )));
        assertThrows(ApiException.class, () -> adapter.verify(token(
                "\"email\":\"learner@example.gov.in\",\"email_verified\":true,"
                        + "\"hd\":\"other.gov.in\""
        )));
        verifier.accept = false;
        assertThrows(ApiException.class, () -> adapter.verify(token(
                "\"email\":\"learner@example.gov.in\",\"email_verified\":true,"
                        + "\"hd\":\"example.gov.in\""
        )));
    }

    @Test
    void reportsVerificationServiceFailuresWithoutAcceptingTheToken() throws Exception {
        TestVerifier verifier = new TestVerifier();
        verifier.failure = new IOException("verification endpoint unavailable");

        ApiException error = assertThrows(ApiException.class,
                () -> new GoogleIdTokenVerifierAdapter(verifier, "").verify(token(
                        "\"email\":\"learner@example.gov.in\",\"email_verified\":true"
                )));

        assertEquals("GOOGLE_VERIFICATION_UNAVAILABLE", error.getCode());
    }

    @Test
    void rejectsMalformedTokensWithoutTreatingThemAsGoogleOutages() throws Exception {
        TestVerifier verifier = new TestVerifier();

        ApiException error = assertThrows(ApiException.class,
                () -> new GoogleIdTokenVerifierAdapter(verifier, "").verify("not-a-token"));

        assertEquals("INVALID_GOOGLE_TOKEN", error.getCode());
    }

    private String token(String claims) {
        String header = Base64.getUrlEncoder().withoutPadding().encodeToString(
                "{\"alg\":\"RS256\",\"kid\":\"test-key\"}".getBytes(StandardCharsets.UTF_8));
        String payload = Base64.getUrlEncoder().withoutPadding().encodeToString(
                ("{\"iss\":\"https://accounts.google.com\",\"aud\":\"client-id\","
                        + "\"sub\":\"1234567890\",\"exp\":4102444800," + claims + "}")
                        .getBytes(StandardCharsets.UTF_8));
        String signature = Base64.getUrlEncoder().withoutPadding().encodeToString(
                "signature".getBytes(StandardCharsets.UTF_8));
        return header + "." + payload + "." + signature;
    }

    private static final class TestVerifier extends GoogleIdTokenVerifier {
        private boolean accept = true;
        private IOException failure;

        private TestVerifier() {
            super(new NetHttpTransport(), GsonFactory.getDefaultInstance());
        }

        @Override
        public boolean verify(GoogleIdToken token) throws GeneralSecurityException, IOException {
            if (failure != null) {
                throw failure;
            }
            return accept;
        }
    }
}
