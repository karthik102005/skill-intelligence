package in.gov.mospi.skillintelligence.course;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "course_competencies")
public class CourseCompetencyEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(name = "competency_id", nullable = false)
    private Long competencyId;

    @Column(name = "relevance_weight", nullable = false, precision = 4, scale = 2)
    private BigDecimal relevanceWeight = BigDecimal.ONE;

    public Long getId() { return id; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Long getCompetencyId() { return competencyId; }
    public void setCompetencyId(Long competencyId) { this.competencyId = competencyId; }
    public BigDecimal getRelevanceWeight() { return relevanceWeight; }
    public void setRelevanceWeight(BigDecimal relevanceWeight) { this.relevanceWeight = relevanceWeight; }
}
