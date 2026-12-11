package in.gov.mospi.skillintelligence.course;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "learner_course_progress")
public class LearnerCourseProgressEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(name = "in_path", nullable = false)
    private boolean inPath = false;

    @Column(name = "completed_modules_json", nullable = false, columnDefinition = "TEXT")
    private String completedModulesJson = "[]";

    @Column(name = "progress_percent", nullable = false)
    private int progressPercent = 0;

    @Column(name = "completed_at")
    private Instant completedAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public boolean isInPath() { return inPath; }
    public void setInPath(boolean inPath) { this.inPath = inPath; }
    public String getCompletedModulesJson() { return completedModulesJson; }
    public void setCompletedModulesJson(String completedModulesJson) { this.completedModulesJson = completedModulesJson; }
    public int getProgressPercent() { return progressPercent; }
    public void setProgressPercent(int progressPercent) { this.progressPercent = progressPercent; }
    public Instant getCompletedAt() { return completedAt; }
    public void setCompletedAt(Instant completedAt) { this.completedAt = completedAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
