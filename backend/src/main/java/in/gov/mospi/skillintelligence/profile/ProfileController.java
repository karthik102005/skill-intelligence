package in.gov.mospi.skillintelligence.profile;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public ResponseEntity<ProfileService.ProfileDto> getProfile() {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(profileService.getOwnProfile(user));
    }

    @PutMapping
    public ResponseEntity<ProfileService.ProfileDto> updateProfile(
            @Valid @RequestBody ProfileService.UpdateProfileRequest request
    ) {
        AuthenticatedUser user = SecurityConfig.requireCurrentUser();
        return ResponseEntity.ok(profileService.updateOwnProfile(user, request));
    }
}
