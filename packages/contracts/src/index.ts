export type UserRole = 'LEARNER' | 'TRAINER' | 'ADMIN';

export interface ApiErrorResponse {
  code: string;
  message: string;
  timestamp: string;
  fieldErrors: Record<string, string>;
}

export interface HealthResponse {
  status: 'UP' | 'DOWN' | 'DEGRADED';
  service: string;
  timestamp: string;
  database: 'UP' | 'DOWN' | 'NOT_CONFIGURED';
  aiProvider: 'CONFIGURED' | 'NOT_CONFIGURED';
}

export interface UserSummary {
  id: number;
  email: string;
  role: UserRole;
  fullName: string;
  active: boolean;
}

export interface AuthResponse {
  user: UserSummary;
  accessToken: string | null;
  expiresAt: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  department?: string;
  designation?: string;
  jobRole?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ProfileDto {
  userId: number;
  fullName: string;
  officialEmail: string;
  department: string | null;
  designation: string | null;
  jobRole: string | null;
  workDomain: string | null;
  education: string | null;
  yearsExperience: number | null;
  selfDeclaredSkills: string[];
  previousTraining: string | null;
  learningGoal: string | null;
  completionPercent: number;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  fullName: string;
  department?: string;
  designation?: string;
  jobRole?: string;
  workDomain?: string;
  education?: string;
  yearsExperience?: number | null;
  selfDeclaredSkills: string[];
  previousTraining?: string;
  learningGoal?: string;
}

export interface CompetencyCategoryDto {
  id: number;
  code: string;
  name: string;
  description: string | null;
  displayOrder: number;
  illustrative: boolean;
}

export interface CompetencyDto {
  id: number;
  categoryId: number;
  categoryCode: string;
  categoryName: string;
  code: string;
  name: string;
  description: string | null;
  defaultTargetLevel: number;
  illustrative: boolean;
  active: boolean;
}

export interface CompetencyGapDto {
  competencyId: number;
  competencyCode: string;
  competencyName: string;
  categoryName: string;
  latestAssessmentScore: number;
  validatedEvidenceScore: number | null;
  combinedScore: number;
  currentLevel: number;
  currentLevelLabel: string;
  targetLevel: number;
  targetLevelLabel: string;
  gapLevels: number;
  provisional: boolean;
  evidenceSource: string;
  suggestedAction: string;
  updatedAt: string | null;
}

export interface AssessmentSummaryDto {
  id: number;
  code: string;
  title: string;
  description: string | null;
  version: number;
  questionCount: number;
}

export interface AssessmentQuestionLearnerDto {
  id: number;
  competencyId: number;
  competencyName: string;
  stem: string;
  options: string[];
  difficultyLevel: number;
  displayOrder: number;
}

export interface AssessmentDetailLearnerDto {
  id: number;
  code: string;
  title: string;
  description: string | null;
  version: number;
  questions: AssessmentQuestionLearnerDto[];
}

export interface SubmitAssessmentRequest {
  answers: Array<{ questionId: number; selectedOptionIndex: number }>;
}

export interface AssessmentQuestionResultDto {
  questionId: number;
  competencyName: string;
  stem: string;
  options: string[];
  selectedOptionIndex: number;
  correctOptionIndex: number;
  correct: boolean;
  explanation: string | null;
}

export interface AssessmentAttemptResultDto {
  attemptId: number;
  assessmentId: number;
  assessmentTitle: string;
  assessmentVersion: number;
  overallScore: number;
  correctCount: number;
  totalQuestions: number;
  submittedAt: string;
  questionResults: AssessmentQuestionResultDto[];
}

export type CourseStatus = 'DRAFT' | 'PUBLISHED';

export interface CourseDto {
  id: number;
  code: string;
  title: string;
  summary: string | null;
  provider: string;
  level: string;
  durationMinutes: number;
  deliveryMode: string;
  catalogueSource: string;
  externalUrl: string | null;
  moduleCount: number;
  status: CourseStatus;
  illustrative: boolean;
  competencies: Array<{ id: number; name: string; relevanceWeight: number }>;
  prerequisiteIds: number[];
  inPath: boolean;
  completedModules: number[];
  progressPercent: number;
  completedAt: string | null;
}

export interface RecommendationDto {
  course: CourseDto;
  rankScore: number;
  reasons: string[];
  targetCompetencies: string[];
  prerequisitesMet: boolean;
}

export interface LearningMaterialDto {
  id: number;
  title: string;
  originalFilename: string;
  contentType: string;
  fileSizeBytes: number;
  pageCount: number;
  extractedCharCount: number;
  extractedPreview: string;
  processingStatus: string;
  accessPolicy: string;
  createdAt: string;
}

export type DraftReviewStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export interface QuestionDraftDto {
  id: number;
  materialId: number | null;
  quizId: number | null;
  competencyId: number | null;
  stem: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string | null;
  sourceEvidence: string | null;
  providerName: string | null;
  modelName: string | null;
  reviewStatus: DraftReviewStatus;
  createdAt: string;
}

export interface AiGenerationResponseDto {
  providerStatus: 'CONFIGURED' | 'NOT_CONFIGURED';
  message: string;
  drafts: QuestionDraftDto[];
}

export interface QuizSummaryDto {
  id: number;
  courseId: number | null;
  competencyId: number | null;
  title: string;
  description: string | null;
  version: number;
  status: 'DRAFT' | 'PUBLISHED';
  maxAttempts: number;
  passThresholdPercent: number;
  questionCount: number;
  attemptsUsed: number;
  publishedAt: string | null;
}

export interface QuizQuestionLearnerDto {
  id: number;
  stem: string;
  options: string[];
}

export interface QuizDetailLearnerDto {
  id: number;
  title: string;
  description: string | null;
  version: number;
  passThresholdPercent: number;
  maxAttempts: number;
  attemptsUsed: number;
  questions: QuizQuestionLearnerDto[];
}

export interface QuizAttemptResultDto {
  attemptId: number;
  quizId: number;
  quizTitle: string;
  quizVersion: number;
  scorePercent: number;
  passed: boolean;
  totalQuestions: number;
  correctCount: number;
  submittedAt: string;
  items: Array<{
    questionId: number;
    stem: string;
    options: string[];
    selectedOptionIndex: number;
    correctOptionIndex: number;
    correct: boolean;
    explanation: string | null;
    sourceEvidence: string | null;
  }>;
}

export interface LearnerAnalyticsDto {
  averageCompetencyScore: number;
  assessedCompetenciesCount: number;
  totalCompetenciesCount: number;
  gapCount: number;
  inProgressCoursesCount: number;
  completedCoursesCount: number;
  assessmentHistory: Array<{
    attemptId: number;
    assessmentTitle: string;
    overallScore: number;
    submittedAt: string;
  }>;
  quizHistory: Array<{
    attemptId: number;
    quizTitle: string;
    scorePercent: number;
    passed: boolean;
    submittedAt: string;
  }>;
}

export interface AdminAnalyticsDto {
  totalLearners: number;
  totalAssessmentsSubmitted: number;
  totalQuizzesSubmitted: number;
  publishedCoursesCount: number;
  publishedQuizzesCount: number;
  pendingReviewDraftsCount: number;
  topSkillGaps: Array<{
    competencyName: string;
    learnersWithGap: number;
    averageScore: number;
  }>;
  courseUsage: Array<{
    courseId: number;
    title: string;
    learnersInPath: number;
    completions: number;
  }>;
}

export interface IntegrationStatusDto {
  provider: string;
  mode: 'SAMPLE_ONLY';
  liveIntegration: false;
  requirementsSummary: string;
  sampleItemCount: number;
}
