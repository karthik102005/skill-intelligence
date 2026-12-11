package in.gov.mospi.skillintelligence.auth;

public interface GoogleIdentityVerifier {

    GoogleIdentity verify(String idToken);

    record GoogleIdentity(String email, String name) {
    }
}
