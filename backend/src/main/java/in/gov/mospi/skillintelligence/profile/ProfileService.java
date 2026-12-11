package in.gov.mospi.skillintelligence.profile;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.ApiException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.time.Instant;
import java.util.List;

@Service
public class ProfileService {

    private final EmployeeProfileRepository profileRepository;
    private final ObjectMapper objectMapper;

    public ProfileService(EmployeeProfileRepository profileRepository, ObjectMapper objectMapper) {
        this.profileRepository = profileRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public ProfileDto getOwnProfile(AuthenticatedUser principal) {
        EmployeeProfileEntity entity = profileRepository.findByUserId(principal.userId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "PROFILE_NOT_FOUND", "Employee profile not found."));
        return toDto(entity);
    }

    @Transactional
    public ProfileDto updateOwnProfile(AuthenticatedUser principal, @Valid UpdateProfileRequest request) {
        EmployeeProfileEntity entity = profileRepository.findByUserId(principal.userId())
                .orElseGet(() -> {
                    EmployeeProfileEntity created = new EmployeeProfileEntity();
                    created.setUserId(principal.userId());
                    created.setOfficialEmail(principal.email());
                    return created;
                });

        entity.setFullName(request.fullName().trim());
        entity.setDepartment(trimOrNull(request.department()));
        entity.setDesignation(trimOrNull(request.designation()));
        entity.setJobRole(trimOrNull(request.jobRole()));
        entity.setWorkDomain(trimOrNull(request.workDomain()));
        entity.setEducation(trimOrNull(request.education()));
        entity.setYearsExperience(request.yearsExperience());
        entity.setPreviousTraining(trimOrNull(request.previousTraining()));
        entity.setLearningGoal(trimOrNull(request.learningGoal()));
        List<String> cleanSkills = request.selfDeclaredSkills() == null ? List.of() :
                request.selfDeclaredSkills().stream()
                        .filter(s -> s != null && !s.isBlank())
                        .map(String::trim)
                        .distinct()
                        .limit(30)
                        .toList();
        entity.setSelfDeclaredSkillsJson(objectMapper.writeValueAsString(cleanSkills));
        entity.setUpdatedAt(Instant.now());
        return toDto(profileRepository.save(entity));
    }

    private ProfileDto toDto(EmployeeProfileEntity entity) {
        List<String> skills;
        try {
            skills = objectMapper.readValue(entity.getSelfDeclaredSkillsJson(), new TypeReference<>() {});
        } catch (Exception ex) {
            skills = List.of();
        }
        int completionPercent = computeCompletion(entity, skills);
        return new ProfileDto(
                entity.getUserId(),
                entity.getFullName(),
                entity.getOfficialEmail(),
                entity.getDepartment(),
                entity.getDesignation(),
                entity.getJobRole(),
                entity.getWorkDomain(),
                entity.getEducation(),
                entity.getYearsExperience(),
                skills,
                entity.getPreviousTraining(),
                entity.getLearningGoal(),
                completionPercent,
                entity.getUpdatedAt()
        );
    }

    private int computeCompletion(EmployeeProfileEntity e, List<String> skills) {
        int filled = 0;
        int total = 6;
        if (e.getFullName() != null && !e.getFullName().isBlank()) filled++;
        if (e.getDepartment() != null && !e.getDepartment().isBlank()) filled++;
        if (e.getJobRole() != null && !e.getJobRole().isBlank()) filled++;
        if (e.getWorkDomain() != null && !e.getWorkDomain().isBlank()) filled++;
        if (!skills.isEmpty()) filled++;
        if (e.getLearningGoal() != null && !e.getLearningGoal().isBlank()) filled++;
        return Math.round((filled * 100.0f) / total);
    }

    private static String trimOrNull(String val) {
        return val == null || val.isBlank() ? null : val.trim();
    }

    public record UpdateProfileRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @Size(max = 150) String department,
            @Size(max = 150) String designation,
            @Size(max = 150) String jobRole,
            @Size(max = 150) String workDomain,
            @Size(max = 150) String education,
            @Min(0) @Max(60) Integer yearsExperience,
            List<@Size(max = 80) String> selfDeclaredSkills,
            @Size(max = 1000) String previousTraining,
            @Size(max = 1000) String learningGoal
    ) {
    }

    public record ProfileDto(
            Long userId,
            String fullName,
            String officialEmail,
            String department,
            String designation,
            String jobRole,
            String workDomain,
            String education,
            Integer yearsExperience,
            List<String> selfDeclaredSkills,
            String previousTraining,
            String learningGoal,
            int completionPercent,
            Instant updatedAt
    ) {
    }
}
