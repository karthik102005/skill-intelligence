package in.gov.mospi.skillintelligence.competency;

import jakarta.persistence.*;

@Entity
@Table(name = "competencies")
public class CompetencyEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "category_id", nullable = false)
    private Long categoryId;

    @Column(nullable = false, unique = true, length = 64)
    private String code;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "default_target_level", nullable = false)
    private int defaultTargetLevel = 3;

    @Column(nullable = false)
    private boolean illustrative = true;

    @Column(nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public int getDefaultTargetLevel() { return defaultTargetLevel; }
    public void setDefaultTargetLevel(int defaultTargetLevel) { this.defaultTargetLevel = defaultTargetLevel; }
    public boolean isIllustrative() { return illustrative; }
    public void setIllustrative(boolean illustrative) { this.illustrative = illustrative; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
