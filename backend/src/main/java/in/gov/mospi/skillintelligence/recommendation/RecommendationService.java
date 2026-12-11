package in.gov.mospi.skillintelligence.recommendation;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.competency.CompetencyService;
import in.gov.mospi.skillintelligence.course.CourseService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    private final CompetencyService competencyService;
    private final CourseService courseService;

    public RecommendationService(CompetencyService competencyService, CourseService courseService) {
        this.competencyService = competencyService;
        this.courseService = courseService;
    }

    @Transactional(readOnly = true)
    public List<RecommendationDto> recommendForLearner(AuthenticatedUser principal, boolean includeCompleted) {
        List<CompetencyService.CompetencyGapDto> gaps = competencyService.getLearnerGaps(principal);
        Map<Long, CompetencyService.CompetencyGapDto> gapByCompId = gaps.stream()
                .collect(Collectors.toMap(CompetencyService.CompetencyGapDto::competencyId, Function.identity()));

        List<CourseService.CourseDto> published = courseService.listPublishedCoursesForLearner(principal);
        Set<Long> completedCourseIds = published.stream()
                .filter(c -> c.progressPercent() >= 100)
                .map(CourseService.CourseDto::id)
                .collect(Collectors.toSet());

        List<RecommendationDto> ranked = new ArrayList<>();
        for (CourseService.CourseDto course : published) {
            if (!includeCompleted && completedCourseIds.contains(course.id())) {
                continue;
            }

            double score = 0.0;
            List<String> reasons = new ArrayList<>();
            List<String> targetCompetencies = new ArrayList<>();

            int maxRelevantLevel = 1;
            for (CourseService.CourseCompetencyDto link : course.competencies()) {
                CompetencyService.CompetencyGapDto gap = gapByCompId.get(link.id());
                if (gap == null) continue;
                targetCompetencies.add(gap.competencyName());
                if (gap.gapLevels() > 0) {
                    double contribution = gap.gapLevels() * 25.0 * link.relevanceWeight();
                    score += contribution;
                    reasons.add("Addresses your " + gap.gapLevels() + "-level gap in " + gap.competencyName()
                            + " (" + gap.currentLevelLabel() + " -> target " + gap.targetLevelLabel() + ").");
                    maxRelevantLevel = Math.max(maxRelevantLevel, gap.currentLevel());
                } else {
                    score += 5.0 * link.relevanceWeight();
                }
            }

            if (reasons.isEmpty()) {
                reasons.add("Aligns with your statistical domain for continued skill reinforcement.");
            }

            boolean prereqsMet = course.prerequisiteIds().isEmpty()
                    || completedCourseIds.containsAll(course.prerequisiteIds());
            if (prereqsMet) {
                score += 10.0;
                if (!course.prerequisiteIds().isEmpty()) {
                    reasons.add("All course prerequisites are completed.");
                }
            } else {
                score -= 15.0;
                reasons.add("Has prerequisite courses not yet completed.");
            }

            int levelFitBonus = computeLevelFitBonus(course.level(), maxRelevantLevel);
            score += levelFitBonus;
            if (levelFitBonus > 0) {
                reasons.add("Course level (" + course.level() + ") fits your current proficiency baseline.");
            }

            if (course.inPath() && course.progressPercent() < 100) {
                score += 4.0;
                reasons.add("Already in your active learning path (" + course.progressPercent() + "% complete).");
            }

            ranked.add(new RecommendationDto(
                    course,
                    Math.round(score * 100.0) / 100.0,
                    reasons,
                    targetCompetencies,
                    prereqsMet
            ));
        }

        ranked.sort(Comparator.comparingDouble(RecommendationDto::rankScore).reversed()
                .thenComparing(r -> r.course().title()));
        return ranked;
    }

    private int computeLevelFitBonus(String level, int currentLevel) {
        String normalized = level == null ? "" : level.trim().toLowerCase();
        return switch (normalized) {
            case "foundational" -> currentLevel <= 2 ? 12 : 4;
            case "intermediate" -> (currentLevel >= 2 && currentLevel <= 4) ? 12 : 4;
            case "advanced" -> currentLevel >= 3 ? 12 : -5;
            default -> 0;
        };
    }

    public record RecommendationDto(
            CourseService.CourseDto course,
            double rankScore,
            List<String> reasons,
            List<String> targetCompetencies,
            boolean prerequisitesMet
    ) {}
}
