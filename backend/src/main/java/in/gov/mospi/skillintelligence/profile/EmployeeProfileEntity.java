package in.gov.mospi.skillintelligence.profile;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "employee_profiles")
public class EmployeeProfileEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, unique = true)
    private Long userId;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "official_email", nullable = false, length = 255)
    private String officialEmail;

    @Column(length = 150)
    private String department;

    @Column(length = 150)
    private String designation;

    @Column(name = "job_role", length = 150)
    private String jobRole;

    @Column(name = "work_domain", length = 150)
    private String workDomain;

    @Column(length = 150)
    private String education;

    @Column(name = "years_experience")
    private Integer yearsExperience;

    @Column(name = "self_declared_skills_json", nullable = false, columnDefinition = "TEXT")
    private String selfDeclaredSkillsJson = "[]";

    @Column(name = "previous_training", columnDefinition = "TEXT")
    private String previousTraining;

    @Column(name = "learning_goal", columnDefinition = "TEXT")
    private String learningGoal;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getOfficialEmail() {
        return officialEmail;
    }

    public void setOfficialEmail(String officialEmail) {
        this.officialEmail = officialEmail;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getJobRole() {
        return jobRole;
    }

    public void setJobRole(String jobRole) {
        this.jobRole = jobRole;
    }

    public String getWorkDomain() {
        return workDomain;
    }

    public void setWorkDomain(String workDomain) {
        this.workDomain = workDomain;
    }

    public String getEducation() {
        return education;
    }

    public void setEducation(String education) {
        this.education = education;
    }

    public Integer getYearsExperience() {
        return yearsExperience;
    }

    public void setYearsExperience(Integer yearsExperience) {
        this.yearsExperience = yearsExperience;
    }

    public String getSelfDeclaredSkillsJson() {
        return selfDeclaredSkillsJson;
    }

    public void setSelfDeclaredSkillsJson(String selfDeclaredSkillsJson) {
        this.selfDeclaredSkillsJson = selfDeclaredSkillsJson;
    }

    public String getPreviousTraining() {
        return previousTraining;
    }

    public void setPreviousTraining(String previousTraining) {
        this.previousTraining = previousTraining;
    }

    public String getLearningGoal() {
        return learningGoal;
    }

    public void setLearningGoal(String learningGoal) {
        this.learningGoal = learningGoal;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
