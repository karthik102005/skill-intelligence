import { Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import { ProtectedRoute } from './components/ProtectedRoute';
import {
  AdminAssessmentsPage,
  AdminAnalyticsPage,
  AdminCompetenciesPage,
  AdminCoursesPage,
  AdminQuizzesPage,
  AssessmentAttemptPage,
  AssessmentResultPage,
  AssessmentsPage,
  CompetenciesPage,
  CourseDetailPage,
  CoursesPage,
  DashboardPage,
  MaterialsPage,
  QuestionReviewPage,
  QuizAttemptPage,
  QuizResultPage,
  QuizzesPage,
  RecommendationsPage,
  SkillGapsPage,
} from './pages/ApiWorkspace';

function LegacyCourseRedirect() {
  const { id } = useParams();
  return <Navigate to={`/app/courses/${id}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<LoginPage key="login" />} />
      <Route path="/register" element={<LoginPage key="register" initialMode="register" />} />
      <Route path="/signin" element={<Navigate to="/login" replace />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute allowedRoles={['LEARNER']}><Outlet /></ProtectedRoute>}>
        <Route path="/app/dashboard" element={<DashboardPage />} />
        <Route path="/app/profile" element={<ProfilePage />} />
        <Route path="/app/competencies" element={<CompetenciesPage />} />
        <Route path="/app/assessments" element={<AssessmentsPage />} />
        <Route path="/app/assessments/:id" element={<AssessmentAttemptPage />} />
        <Route path="/app/results/:attemptId" element={<AssessmentResultPage />} />
        <Route path="/app/skill-gaps" element={<SkillGapsPage />} />
        <Route path="/app/recommendations" element={<RecommendationsPage />} />
        <Route path="/app/courses" element={<CoursesPage />} />
        <Route path="/app/courses/:id" element={<CourseDetailPage />} />
        <Route path="/app/quizzes" element={<QuizzesPage />} />
        <Route path="/app/quizzes/:id" element={<QuizAttemptPage />} />
        <Route path="/app/quiz-results/:attemptId" element={<QuizResultPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'TRAINER']}><Outlet /></ProtectedRoute>}>
        <Route path="/admin/dashboard" element={<AdminAnalyticsPage />} />
        <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
        <Route path="/admin/competencies" element={<AdminCompetenciesPage />} />
        <Route path="/admin/assessments" element={<AdminAssessmentsPage />} />
        <Route path="/admin/courses" element={<AdminCoursesPage />} />
        <Route path="/admin/materials" element={<MaterialsPage />} />
        <Route path="/admin/question-review" element={<QuestionReviewPage />} />
        <Route path="/admin/quizzes" element={<AdminQuizzesPage />} />
      </Route>

      <Route path="/profile-setup" element={<Navigate to="/app/profile" replace />} />
      <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/assessment" element={<Navigate to="/app/assessments" replace />} />
      <Route path="/skill-gap" element={<Navigate to="/app/skill-gaps" replace />} />
      <Route path="/catalogue" element={<Navigate to="/app/courses" replace />} />
      <Route path="/courses/:id" element={<LegacyCourseRedirect />} />
      <Route path="/trainer/*" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
