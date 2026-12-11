export type RootStackParamList = {
  Welcome: undefined;
  Auth: undefined;
  Dashboard: undefined;
  Profile: undefined;
  Competencies: undefined;
  Assessments: undefined;
  AssessmentRun: { assessmentId: string };
  AssessmentResult: { attemptId: string };
  SkillGaps: undefined;
  Courses: undefined;
  CourseDetail: { courseId: string };
  Quizzes: undefined;
  QuizAttempt: { quizId: string };
  QuizResult: { attemptId: string };
  Settings: undefined;
};
