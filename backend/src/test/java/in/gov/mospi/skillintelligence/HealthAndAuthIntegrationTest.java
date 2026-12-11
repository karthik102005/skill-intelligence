package in.gov.mospi.skillintelligence;

import in.gov.mospi.skillintelligence.auth.GoogleIdentityVerifier;
import in.gov.mospi.skillintelligence.auth.UserEntity;
import in.gov.mospi.skillintelligence.auth.UserRepository;
import in.gov.mospi.skillintelligence.common.ApiException;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class HealthAndAuthIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @MockitoBean
    private GoogleIdentityVerifier googleIdentityVerifier;

    @Test
    void healthAndOpenApiArePublicAndHealthyInTestProfile() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(jsonPath("$.database").value("UP"))
                .andExpect(jsonPath("$.aiProvider").value("NOT_CONFIGURED"));

        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk());
    }

    @Test
    void protectedEndpointsRejectUnauthenticatedRequests() throws Exception {
        mockMvc.perform(get("/api/v1/profile"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("UNAUTHORIZED"));
    }

    @Test
    void googleSignInIsPublicAndReportsMissingServerConfiguration() throws Exception {
        when(googleIdentityVerifier.verify(anyString())).thenThrow(
                new ApiException(org.springframework.http.HttpStatus.SERVICE_UNAVAILABLE,
                        "GOOGLE_AUTH_NOT_CONFIGURED", "Google sign-in is not configured on this server.")
        );
        mockMvc.perform(post("/api/v1/auth/google")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"idToken":"google-id-token"}
                                """))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.code").value("GOOGLE_AUTH_NOT_CONFIGURED"));
    }

    @Test
    void googleSignInCreatesLearnerAndIssuesMobileSession() throws Exception {
        String email = UUID.randomUUID() + "@mospi.example.gov.in";
        when(googleIdentityVerifier.verify("verified-token"))
                .thenReturn(new GoogleIdentityVerifier.GoogleIdentity(email, "Google Test Learner"));

        String response = mockMvc.perform(post("/api/v1/auth/google")
                        .header("X-Client-Type", "MOBILE")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"idToken":"verified-token"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.email").value(email))
                .andExpect(jsonPath("$.user.role").value("LEARNER"))
                .andExpect(jsonPath("$.accessToken").isNotEmpty())
                .andReturn()
                .getResponse()
                .getContentAsString();
        String token = tools.jackson.databind.json.JsonMapper.builder().build()
                .readTree(response).get("accessToken").asText();

        mockMvc.perform(get("/api/v1/auth/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value(email));
    }

    @Test
    void googleSignInPreservesAnExistingAdministrativeRole() throws Exception {
        String email = UUID.randomUUID() + "@mospi.example.gov.in";
        mockMvc.perform(post("/api/v1/auth/register")
                        .header("X-Client-Type", "MOBILE")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email":"%s",
                                  "password":"StrongPassword123!",
                                  "fullName":"Existing Administrator"
                                }
                                """.formatted(email)))
                .andExpect(status().isCreated());

        UserEntity existingUser = userRepository.findByEmailIgnoreCase(email).orElseThrow();
        existingUser.setRole("ADMIN");
        userRepository.save(existingUser);
        when(googleIdentityVerifier.verify("verified-admin-token"))
                .thenReturn(new GoogleIdentityVerifier.GoogleIdentity(email, "Ignored Google Name"));

        mockMvc.perform(post("/api/v1/auth/google")
                        .header("X-Client-Type", "MOBILE")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"idToken":"verified-admin-token"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.role").value("ADMIN"))
                .andExpect(jsonPath("$.user.fullName").value("Existing Administrator"));
    }

    @Test
    void illustrativeFrameworkAndDiagnosticAssessmentAreAvailable() throws Exception {
        String token = registerToken();
        mockMvc.perform(get("/api/v1/competencies").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.categories[0].code").value("STATISTICAL"))
                .andExpect(jsonPath("$.competencies[0].code").value("SURVEY_DESIGN"));

        mockMvc.perform(get("/api/v1/assessments").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].code").value("CORE_DIAGNOSTIC"))
                .andExpect(jsonPath("$[0].questionCount").value(3));
    }

    @Test
    void learnerCanSubmitAssessmentAndReceiveOwnedResultsAndRecommendations() throws Exception {
        String token = registerToken();
        JsonMapper mapper = JsonMapper.builder().build();

        String assessmentList = mockMvc.perform(get("/api/v1/assessments")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        long assessmentId = mapper.readTree(assessmentList).get(0).get("id").asLong();

        String detail = mockMvc.perform(get("/api/v1/assessments/" + assessmentId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.questions[0].correctOptionIndex").doesNotExist())
                .andReturn().getResponse().getContentAsString();
        JsonNode questions = mapper.readTree(detail).get("questions");
        List<Map<String, Object>> answers = new ArrayList<>();
        for (JsonNode question : questions) {
            answers.add(Map.of("questionId", question.get("id").asLong(), "selectedOptionIndex", 0));
        }

        String submitted = mockMvc.perform(post("/api/v1/assessments/" + assessmentId + "/attempts")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("answers", answers))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.overallScore").value(100))
                .andExpect(jsonPath("$.questionResults[0].correct").value(true))
                .andReturn().getResponse().getContentAsString();
        long attemptId = mapper.readTree(submitted).get("attemptId").asLong();

        mockMvc.perform(get("/api/v1/assessments/attempts/" + attemptId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.attemptId").value(attemptId));

        String otherToken = registerToken();
        mockMvc.perform(get("/api/v1/assessments/attempts/" + attemptId)
                        .header("Authorization", "Bearer " + otherToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/v1/recommendations").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].reasons").isArray())
                .andExpect(jsonPath("$[0].course.illustrative").value(true));

        mockMvc.perform(get("/api/v1/analytics/learner").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assessedCompetenciesCount").value(3))
                .andExpect(jsonPath("$.assessmentHistory[0].overallScore").value(100));

        mockMvc.perform(get("/api/v1/integrations/status").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.mode == 'SAMPLE_ONLY' && @.liveIntegration == false)]").isNotEmpty());
    }

    @Test
    void assessmentSubmissionRejectsDuplicateAndUnknownQuestionIds() throws Exception {
        String token = registerToken();
        JsonMapper mapper = JsonMapper.builder().build();
        String detail = mockMvc.perform(get("/api/v1/assessments/1")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        JsonNode questions = mapper.readTree(detail).get("questions");
        List<Map<String, Object>> validAnswers = new ArrayList<>();
        for (JsonNode question : questions) {
            validAnswers.add(Map.of("questionId", question.get("id").asLong(), "selectedOptionIndex", 0));
        }

        List<Map<String, Object>> duplicateAnswers = new ArrayList<>(validAnswers);
        duplicateAnswers.add(validAnswers.get(0));
        mockMvc.perform(post("/api/v1/assessments/1/attempts")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("answers", duplicateAnswers))))
                .andExpect(status().isBadRequest());

        List<Map<String, Object>> unknownAnswers = new ArrayList<>(validAnswers);
        unknownAnswers.add(Map.of("questionId", 999999, "selectedOptionIndex", 0));
        mockMvc.perform(post("/api/v1/assessments/1/attempts")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("answers", unknownAnswers))))
                .andExpect(status().isBadRequest());
    }

    private String registerToken() throws Exception {
        String payload = """
                {
                  "email": "%s@mospi.example.gov.in",
                  "password": "StrongPassword123!",
                  "fullName": "Framework Test Learner"
                }
                """.formatted(UUID.randomUUID());
        String body = mockMvc.perform(post("/api/v1/auth/register")
                        .header("X-Client-Type", "MOBILE")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString();
        return tools.jackson.databind.json.JsonMapper.builder().build()
                .readTree(body).get("accessToken").asText();
    }

    @Test
    void mobileRegistrationLoginProfileUpdateAndLogoutFlowWorks() throws Exception {
        String registerPayload = """
                {
                  "email": "learner.one@mospi.example.gov.in",
                  "password": "StrongPassword123!",
                  "fullName": "Aarav Verma",
                  "department": "Price Statistics Division",
                  "jobRole": "Statistical Officer"
                }
                """;

        String registerBody = mockMvc.perform(post("/api/v1/auth/register")
                        .header("X-Client-Type", "MOBILE")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.user.role").value("LEARNER"))
                .andExpect(jsonPath("$.accessToken").isNotEmpty())
                .andReturn()
                .getResponse()
                .getContentAsString();

        String token = tools.jackson.databind.json.JsonMapper.builder().build()
                .readTree(registerBody)
                .get("accessToken")
                .asText();

        mockMvc.perform(get("/api/v1/profile")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value("Aarav Verma"));

        String updatePayload = """
                {
                  "fullName": "Aarav Verma",
                  "department": "Price Statistics Division",
                  "designation": "Senior Statistical Officer",
                  "jobRole": "Senior Statistical Officer",
                  "workDomain": "Price Statistics",
                  "selfDeclaredSkills": ["CPI", "R", "Survey Sampling"],
                  "learningGoal": "Strengthen seasonal adjustment skills"
                }
                """;

        mockMvc.perform(put("/api/v1/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.completionPercent").value(100))
                .andExpect(jsonPath("$.selfDeclaredSkills[0]").value("CPI"));

        // Learner must be blocked from admin endpoints
        mockMvc.perform(get("/api/v1/admin/users")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"));

        // Logout revokes token
        mockMvc.perform(post("/api/v1/auth/logout")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/v1/profile")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isUnauthorized());
    }
}
