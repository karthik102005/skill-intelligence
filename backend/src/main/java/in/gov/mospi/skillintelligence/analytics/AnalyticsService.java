package in.gov.mospi.skillintelligence.analytics;

import in.gov.mospi.skillintelligence.assessment.AssessmentAttemptEntity;
import in.gov.mospi.skillintelligence.assessment.AssessmentAttemptRepository;
import in.gov.mospi.skillintelligence.assessment.AssessmentEntity;
import in.gov.mospi.skillintelligence.assessment.AssessmentRepository;
import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.auth.UserEntity;
import in.gov.mospi.skillintelligence.auth.UserRepository;
import in.gov.mospi.skillintelligence.competency.CompetencyEntity;
import in.gov.mospi.skillintelligence.competency.CompetencyEvidenceEntity;
import in.gov.mospi.skillintelligence.competency.CompetencyEvidenceRepository;
import in.gov.mospi.skillintelligence.competency.CompetencyRepository;
import in.gov.mospi.skillintelligence.competency.CompetencyService;
import in.gov.mospi.skillintelligence.course.CourseEntity;
import in.gov.mospi.skillintelligence.course.CourseRepository;
import in.gov.mospi.skillintelligence.course.LearnerCourseProgressEntity;
import in.gov.mospi.skillintelligence.course.LearnerCourseProgressRepository;
import in.gov.mospi.skillintelligence.quiz.QuestionDraftRepository;
import in.gov.mospi.skillintelligence.quiz.QuizAttemptEntity;
import in.gov.mospi.skillintelligence.quiz.QuizAttemptRepository;
import in.gov.mospi.skillintelligence.quiz.QuizEntity;
import in.gov.mospi.skillintelligence.quiz.QuizRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final CompetencyService competencyService;
    private final CompetencyRepository competencyRepository;
    private final CompetencyEvidenceRepository evidenceRepository;
    private final AssessmentRepository assessmentRepository;
    private final AssessmentAttemptRepository assessmentAttemptRepository;
    private final CourseRepository courseRepository;
    private final LearnerCourseProgressRepository courseProgressRepository;
    private final QuizRepository quizRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final QuestionDraftRepository draftRepository;
    private final UserRepository userRepository;

    public AnalyticsService(
            CompetencyService competencyService,
            CompetencyRepository competencyRepository,
            CompetencyEvidenceRepository evidenceRepository,
            AssessmentRepository assessmentRepository,
            AssessmentAttemptRepository assessmentAttemptRepository,
            CourseRepository courseRepository,
            LearnerCourseProgressRepository courseProgressRepository,
            QuizRepository quizRepository,
            QuizAttemptRepository quizAttemptRepository,
            QuestionDraftRepository draftRepository,
            UserRepository userRepository
    ) {
        this.competencyService = competencyService;
        this.competencyRepository = competencyRepository;
        this.evidenceRepository = evidenceRepository;
        this.assessmentRepository = assessmentRepository;
        this.assessmentAttemptRepository = assessmentAttemptRepository;
        this.courseRepository = courseRepository;
        this.courseProgressRepository = courseProgressRepository;
        this.quizRepository = quizRepository;
        this.quizAttemptRepository = quizAttemptRepository;
        this.draftRepository = draftRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public LearnerAnalyticsDto getLearnerAnalytics(AuthenticatedUser principal) {
        List<CompetencyService.CompetencyGapDto> gaps = competencyService.getLearnerGaps(principal);
        List<CompetencyService.CompetencyGapDto> assessed = gaps.stream()
                .filter(g -> !"NOT_ASSESSED".equals(g.evidenceSource()))
                .toList();

        double avgScore = assessed.isEmpty()
                ? 0.0
                : Math.round((assessed.stream().mapToDouble(CompetencyService.CompetencyGapDto::combinedScore).average().orElse(0.0)) * 100.0) / 100.0;
        int gapCount = (int) gaps.stream().filter(g -> g.gapLevels() > 0).count();

        List<LearnerCourseProgressEntity> progressList = courseProgressRepository.findByUserId(principal.userId());
        int inProgress = (int) progressList.stream().filter(p -> p.isInPath() && p.getProgressPercent() < 100).count();
        int completed = (int) progressList.stream().filter(p -> p.getProgressPercent() >= 100).count();

        Map<Long, String> assessmentTitles = assessmentRepository.findAll().stream()
                .collect(Collectors.toMap(AssessmentEntity::getId, AssessmentEntity::getTitle));
        List<AssessmentHistoryItem> assessmentHistory = assessmentAttemptRepository
                .findByUserIdOrderBySubmittedAtDesc(principal.userId()).stream()
                .limit(10)
                .map(a -> new AssessmentHistoryItem(
                        a.getId(),
                        assessmentTitles.getOrDefault(a.getAssessmentId(), "Assessment"),
                        a.getOverallScore().doubleValue(),
                        a.getSubmittedAt()
                ))
                .toList();

        Map<Long, String> quizTitles = quizRepository.findAll().stream()
                .collect(Collectors.toMap(QuizEntity::getId, QuizEntity::getTitle));
        List<QuizHistoryItem> quizHistory = quizAttemptRepository
                .findByUserIdOrderBySubmittedAtDesc(principal.userId()).stream()
                .limit(10)
                .map(q -> new QuizHistoryItem(
                        q.getId(),
                        quizTitles.getOrDefault(q.getQuizId(), "Quiz"),
                        q.getScorePercent().doubleValue(),
                        q.isPassed(),
                        q.getSubmittedAt()
                ))
                .toList();

        return new LearnerAnalyticsDto(
                avgScore,
                assessed.size(),
                gaps.size(),
                gapCount,
                inProgress,
                completed,
                assessmentHistory,
                quizHistory
        );
    }

    @Transactional(readOnly = true)
    public AdminAnalyticsDto getAdminAggregateAnalytics() {
        long totalLearners = userRepository.findAll().stream()
                .filter(u -> "LEARNER".equals(u.getRole()) && u.isActive())
                .count();
        long totalAssessments = assessmentAttemptRepository.count();
        long totalQuizzes = quizAttemptRepository.count();
        long publishedCourses = courseRepository.findByStatusOrderByIdAsc("PUBLISHED").size();
        long publishedQuizzes = quizRepository.findByStatusOrderByIdAsc("PUBLISHED").size();
        long pendingDrafts = draftRepository.countByReviewStatus("PENDING_REVIEW");

        Map<Long, String> compNames = competencyRepository.findAll().stream()
                .collect(Collectors.toMap(CompetencyEntity::getId, CompetencyEntity::getName));
        Map<Long, List<CompetencyEvidenceEntity>> evByComp = evidenceRepository.findAll().stream()
                .collect(Collectors.groupingBy(CompetencyEvidenceEntity::getCompetencyId));

        List<TopSkillGapItem> topGaps = evByComp.entrySet().stream()
                .map(entry -> {
                    long gapUsers = entry.getValue().stream().filter(e -> e.getGapLevels() > 0).count();
                    double avg = entry.getValue().stream().mapToDouble(e -> e.getCombinedScore().doubleValue()).average().orElse(0.0);
                    return new TopSkillGapItem(
                            compNames.getOrDefault(entry.getKey(), "Competency"),
                            (int) gapUsers,
                            Math.round(avg * 100.0) / 100.0
                    );
                })
                .sorted(Comparator.comparingInt(TopSkillGapItem::learnersWithGap).reversed())
                .limit(8)
                .toList();

        Map<Long, List<LearnerCourseProgressEntity>> progByCourse = courseProgressRepository.findAll().stream()
                .collect(Collectors.groupingBy(LearnerCourseProgressEntity::getCourseId));

        List<CourseUsageItem> courseUsage = courseRepository.findAll().stream()
                .map(c -> {
                    List<LearnerCourseProgressEntity> entries = progByCourse.getOrDefault(c.getId(), List.of());
                    int inPath = (int) entries.stream().filter(LearnerCourseProgressEntity::isInPath).count();
                    int completions = (int) entries.stream().filter(e -> e.getProgressPercent() >= 100).count();
                    return new CourseUsageItem(c.getId(), c.getTitle(), inPath, completions);
                })
                .sorted(Comparator.comparingInt(CourseUsageItem::learnersInPath).reversed())
                .limit(10)
                .toList();

        return new AdminAnalyticsDto(
                totalLearners,
                totalAssessments,
                totalQuizzes,
                publishedCourses,
                publishedQuizzes,
                pendingDrafts,
                topGaps,
                courseUsage
        );
    }

    public record AssessmentHistoryItem(Long attemptId, String assessmentTitle, double overallScore, Instant submittedAt) {}
    public record QuizHistoryItem(Long attemptId, String quizTitle, double scorePercent, boolean passed, Instant submittedAt) {}
    public record LearnerAnalyticsDto(
            double averageCompetencyScore, int assessedCompetenciesCount, int totalCompetenciesCount,
            int gapCount, int inProgressCoursesCount, int completedCoursesCount,
            List<AssessmentHistoryItem> assessmentHistory, List<QuizHistoryItem> quizHistory
    ) {}
    public record TopSkillGapItem(String competencyName, int learnersWithGap, double averageScore) {}
    public record CourseUsageItem(Long courseId, String title, int learnersInPath, int completions) {}
    public record AdminAnalyticsDto(
            long totalLearners, long totalAssessmentsSubmitted, long totalQuizzesSubmitted,
            long publishedCoursesCount, long publishedQuizzesCount, long pendingReviewDraftsCount,
            List<TopSkillGapItem> topSkillGaps, List<CourseUsageItem> courseUsage
    ) {}
}
