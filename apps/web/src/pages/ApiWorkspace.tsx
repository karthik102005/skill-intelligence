import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import type {
  AdminAnalyticsDto,
  AiGenerationResponseDto,
  AssessmentAttemptResultDto,
  AssessmentDetailLearnerDto,
  AssessmentSummaryDto,
  CompetencyDto,
  CompetencyGapDto,
  CourseDto,
  IntegrationStatusDto,
  LearnerAnalyticsDto,
  LearningMaterialDto,
  ProfileDto,
  QuestionDraftDto,
  QuizAttemptResultDto,
  QuizDetailLearnerDto,
  QuizSummaryDto,
  RecommendationDto,
} from '@skill-intelligence/contracts';
import { ApiClientError } from '@skill-intelligence/shared';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const links = [
  ['/app/dashboard', 'Dashboard'],
  ['/app/profile', 'Profile'],
  ['/app/competencies', 'Competencies'],
  ['/app/assessments', 'Assessments'],
  ['/app/skill-gaps', 'Skill gaps'],
  ['/app/recommendations', 'Recommendations'],
  ['/app/courses', 'Courses'],
  ['/app/quizzes', 'Quizzes'],
] as const;

const adminLinks = [
  ['/admin/dashboard', 'Overview'],
  ['/admin/competencies', 'Competencies'],
  ['/admin/assessments', 'Assessments'],
  ['/admin/courses', 'Courses'],
  ['/admin/materials', 'Materials'],
  ['/admin/question-review', 'Question review'],
  ['/admin/quizzes', 'Quizzes'],
  ['/admin/analytics', 'Analytics'],
] as const;

const fieldClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200';
const buttonClass = 'inline-flex items-center justify-center rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2';
const secondaryClass = 'inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2';

function messageOf(error: unknown): string {
  return error instanceof ApiClientError ? error.message : 'Unable to reach the Skill Intelligence backend.';
}

function useResource<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await api.get<T>(path));
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, loading, error, reload };
}

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</section>;
}

function Notice({ children, tone = 'error' }: { children: React.ReactNode; tone?: 'error' | 'success' | 'info' }) {
  const styles = {
    error: 'border-red-200 bg-red-50 text-red-800',
    success: 'border-green-200 bg-green-50 text-green-800',
    info: 'border-blue-200 bg-blue-50 text-blue-900',
  };
  return <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-4 py-3 text-sm ${styles[tone]}`}>{children}</div>;
}

function ResourceStatus({ loading, error, retry }: { loading: boolean; error: string | null; retry: () => void }) {
  if (loading) return <p role="status" className="text-sm text-slate-600">Loading from the Skill Intelligence backend…</p>;
  if (error) return <Notice>{error} <button type="button" onClick={retry} className="ml-2 underline">Retry</button></Notice>;
  return null;
}

function WorkspaceLayout({ title, children }: { title: string; children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'TRAINER';
  const nav = isAdmin ? adminLinks : links;
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to={isAdmin ? '/admin/dashboard' : '/app/dashboard'} className="font-bold text-indigo-950">Skill Intelligence</Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-600 sm:inline">{user?.fullName}</span>
            <button type="button" className={secondaryClass} onClick={async () => { await logout(); navigate('/login'); }}>Sign out</button>
          </div>
        </div>
        <nav aria-label="Workspace navigation" className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `whitespace-nowrap rounded-full px-3 py-2 text-sm ${isActive ? 'bg-indigo-100 font-semibold text-indigo-900' : 'text-slate-600 hover:bg-slate-100'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">{isAdmin ? 'Admin & trainer workspace' : 'Learner workspace'}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">{title}</h1>
        </div>
        {children}
      </main>
    </div>
  );
}

function DashboardPage() {
  const analytics = useResource<LearnerAnalyticsDto>('/api/v1/analytics/learner');
  const gaps = useResource<CompetencyGapDto[]>('/api/v1/competencies/gaps');
  const recommendations = useResource<RecommendationDto[]>('/api/v1/recommendations');
  const courses = useResource<CourseDto[]>('/api/v1/courses');
  const { profile } = useAuth();
  const busy = analytics.loading || gaps.loading || recommendations.loading || courses.loading;
  const error = analytics.error || gaps.error || recommendations.error || courses.error;
  return (
    <WorkspaceLayout title={`Welcome, ${profile?.fullName || 'learner'}`}>
      {(busy || error) && <ResourceStatus loading={busy} error={error} retry={() => { void analytics.reload(); void gaps.reload(); void recommendations.reload(); void courses.reload(); }} />}
      {!busy && !error && analytics.data && gaps.data && recommendations.data && courses.data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="Competency score" value={`${analytics.data.averageCompetencyScore}%`} />
            <Metric label="Competencies assessed" value={`${analytics.data.assessedCompetenciesCount}/${analytics.data.totalCompetenciesCount}`} />
            <Metric label="Open skill gaps" value={analytics.data.gapCount} />
            <Metric label="Courses in progress" value={analytics.data.inProgressCoursesCount} />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel>
              <h2 className="text-lg font-semibold">Priority skill gaps</h2>
              {gaps.data.filter((gap) => gap.gapLevels > 0).slice(0, 5).map((gap) => (
                <p key={gap.competencyId} className="mt-3 text-sm">
                  <strong>{gap.competencyName}</strong> · {gap.currentLevelLabel} to {gap.targetLevelLabel}
                  {gap.provisional && <span className="ml-2 text-amber-700">Provisional</span>}
                </p>
              ))}
              {gaps.data.every((gap) => gap.gapLevels === 0) && <p className="mt-3 text-sm text-slate-600">No assessed gaps yet. Complete an assessment to establish your baseline.</p>}
              <Link className="mt-4 inline-block text-sm font-semibold text-indigo-700 underline" to="/app/skill-gaps">Review all gaps</Link>
            </Panel>
            <Panel>
              <h2 className="text-lg font-semibold">Recommended next steps</h2>
              {recommendations.data.slice(0, 3).map((item) => (
                <div key={item.course.id} className="mt-3 border-t border-slate-100 pt-3">
                  <Link className="font-semibold text-indigo-800 underline" to={`/app/courses/${item.course.id}`}>{item.course.title}</Link>
                  <p className="mt-1 text-sm text-slate-600">{item.reasons[0]}</p>
                </div>
              ))}
              {!recommendations.data.length && <p className="mt-3 text-sm text-slate-600">No recommendations are available yet.</p>}
            </Panel>
          </div>
          <Panel>
            <h2 className="text-lg font-semibold">Learning progress</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {courses.data.filter((course) => course.inPath).map((course) => (
                <Link key={course.id} className="rounded-lg border border-slate-200 p-3 hover:border-indigo-400" to={`/app/courses/${course.id}`}>
                  <span className="font-semibold">{course.title}</span>
                  <span className="mt-1 block text-sm text-slate-600">{course.progressPercent}% complete</span>
                </Link>
              ))}
              {!courses.data.some((course) => course.inPath) && <p className="text-sm text-slate-600">Add a course to your learning path to track progress.</p>}
            </div>
          </Panel>
          <Panel>
            <h2 className="text-lg font-semibold">Recent assessments</h2>
            {analytics.data.assessmentHistory.map((attempt) => <p key={attempt.attemptId} className="mt-2 text-sm">{attempt.assessmentTitle} · {attempt.overallScore}%</p>)}
            {!analytics.data.assessmentHistory.length && <p className="mt-2 text-sm text-slate-600">No completed assessments yet.</p>}
          </Panel>
        </>
      )}
    </WorkspaceLayout>
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return <Panel><p className="text-sm text-slate-600">{label}</p><p className="mt-2 text-2xl font-bold text-indigo-950">{value}</p></Panel>;
}

function CompetenciesPage() {
  const resource = useResource<{ categories: Array<{ id: number; code: string; name: string; description: string | null; illustrative: boolean }>; competencies: CompetencyDto[] }>('/api/v1/competencies');
  return (
    <WorkspaceLayout title="Competency framework">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data?.categories.map((category) => (
        <Panel key={category.id}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{category.name}</h2>
            {category.illustrative && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-900">Illustrative sample, not an official standard</span>}
          </div>
          {category.description && <p className="mt-1 text-sm text-slate-600">{category.description}</p>}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {resource.data?.competencies.filter((competency) => competency.categoryId === category.id).map((competency) => (
              <article key={competency.id} className="rounded-lg border border-slate-200 p-4">
                <h3 className="font-semibold">{competency.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{competency.description || 'No description available.'}</p>
                <p className="mt-2 text-xs text-slate-500">Target level: {competency.defaultTargetLevel}/5</p>
              </article>
            ))}
          </div>
        </Panel>
      ))}
    </WorkspaceLayout>
  );
}

function SkillGapsPage() {
  const resource = useResource<CompetencyGapDto[]>('/api/v1/competencies/gaps');
  return (
    <WorkspaceLayout title="Skill gaps">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data?.map((gap) => (
        <Panel key={gap.competencyId}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">{gap.categoryName}</p>
              <h2 className="mt-1 text-lg font-semibold">{gap.competencyName}</h2>
            </div>
            <span className={`rounded-full px-3 py-1 text-sm ${gap.gapLevels > 0 ? 'bg-amber-100 text-amber-900' : 'bg-green-100 text-green-900'}`}>
              {gap.gapLevels > 0 ? `${gap.gapLevels} level gap` : 'Target met'}
            </span>
          </div>
          <p className="mt-3 text-sm">Current: <strong>{gap.currentLevelLabel}</strong> · Target: <strong>{gap.targetLevelLabel}</strong> · Evidence: {gap.evidenceSource.replaceAll('_', ' ').toLowerCase()}</p>
          {gap.provisional && <p className="mt-1 text-sm text-amber-800">Provisional: assessment results only; no validated evidence is recorded.</p>}
          <p className="mt-2 text-sm text-slate-600">{gap.suggestedAction}</p>
        </Panel>
      ))}
      {resource.data?.length === 0 && <Panel><p>No competencies are configured.</p></Panel>}
    </WorkspaceLayout>
  );
}

function RecommendationsPage() {
  const resource = useResource<RecommendationDto[]>('/api/v1/recommendations');
  return (
    <WorkspaceLayout title="Course recommendations">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data?.map((item) => (
        <Panel key={item.course.id}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-lg font-semibold">{item.course.title}</h2><p className="mt-1 text-sm text-slate-600">{item.course.provider} · {item.course.level} · {item.course.durationMinutes} min</p></div>
            <Link className={secondaryClass} to={`/app/courses/${item.course.id}`}>View course</Link>
          </div>
          <p className="mt-3 text-sm">{item.course.summary || 'No course summary provided.'}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{item.reasons.map((reason, index) => <li key={`${item.course.id}-${index}`}>{reason}</li>)}</ul>
          <p className="mt-2 text-xs text-slate-500">{item.course.illustrative ? 'Illustrative sample catalogue' : item.course.catalogueSource}</p>
        </Panel>
      ))}
      {resource.data?.length === 0 && <Panel>No published courses are available for recommendation.</Panel>}
    </WorkspaceLayout>
  );
}

function AssessmentsPage() {
  const resource = useResource<AssessmentSummaryDto[]>('/api/v1/assessments');
  return (
    <WorkspaceLayout title="Competency assessments">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data?.map((assessment) => (
        <Panel key={assessment.id} className="flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="font-semibold">{assessment.title}</h2><p className="mt-1 text-sm text-slate-600">{assessment.description || 'Competency diagnostic'} · {assessment.questionCount} questions · v{assessment.version}</p></div>
          <Link className={buttonClass} to={`/app/assessments/${assessment.id}`}>Start assessment</Link>
        </Panel>
      ))}
      {resource.data?.length === 0 && <Panel>No assessments are currently available.</Panel>}
      <Panel><Link className="text-sm font-semibold text-indigo-700 underline" to="/app/dashboard">View your previous results on the dashboard</Link></Panel>
    </WorkspaceLayout>
  );
}

function AssessmentAttemptPage() {
  const { id = '' } = useParams();
  const resource = useResource<AssessmentDetailLearnerDto>(`/api/v1/assessments/${id}`);
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async () => {
    if (!resource.data || Object.keys(answers).length !== resource.data.questions.length) {
      setError('Please answer every question before submitting.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const result = await api.post<AssessmentAttemptResultDto>(`/api/v1/assessments/${id}/attempts`, {
        answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({ questionId: Number(questionId), selectedOptionIndex })),
      });
      navigate(`/app/results/${result.attemptId}`);
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <WorkspaceLayout title={resource.data?.title || 'Assessment'}>
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {error && <Notice>{error}</Notice>}
      {resource.data?.questions.map((question, index) => (
        <Panel key={question.id}>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">Question {index + 1} of {resource.data!.questions.length} · {question.competencyName}</p>
          <h2 className="mt-2 font-semibold">{question.stem}</h2>
          <fieldset className="mt-4 space-y-2">
            <legend className="sr-only">Select an answer</legend>
            {question.options.map((option, optionIndex) => (
              <label key={optionIndex} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3 hover:bg-slate-50">
                <input type="radio" name={`question-${question.id}`} checked={answers[question.id] === optionIndex} onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </fieldset>
        </Panel>
      ))}
      {resource.data && <div className="flex justify-end"><button type="button" className={buttonClass} disabled={submitting} onClick={() => void submit()}>{submitting ? 'Submitting…' : 'Submit assessment'}</button></div>}
    </WorkspaceLayout>
  );
}

function AssessmentResultPage() {
  const { attemptId = '' } = useParams();
  const resource = useResource<AssessmentAttemptResultDto>(`/api/v1/assessments/attempts/${attemptId}`);
  return (
    <WorkspaceLayout title="Assessment result">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data && <>
        <Panel><p className="text-sm text-slate-600">{resource.data.assessmentTitle} · version {resource.data.assessmentVersion}</p><p className="mt-2 text-3xl font-bold">{resource.data.overallScore}%</p><p className="mt-1 text-sm">{resource.data.correctCount} of {resource.data.totalQuestions} correct</p></Panel>
        {resource.data.questionResults.map((item) => <Panel key={item.questionId}><h2 className="font-semibold">{item.stem}</h2><p className="mt-2 text-sm">Your answer: {item.options[item.selectedOptionIndex]}</p><p className="text-sm">Correct answer: {item.options[item.correctOptionIndex]}</p>{item.explanation && <p className="mt-2 text-sm text-slate-600">{item.explanation}</p>}</Panel>)}
        <Link className={secondaryClass} to="/app/skill-gaps">Review updated skill gaps</Link>
      </>}
    </WorkspaceLayout>
  );
}

function CoursesPage() {
  const resource = useResource<CourseDto[]>('/api/v1/courses');
  const [error, setError] = useState<string | null>(null);
  const addToPath = async (course: CourseDto) => {
    setError(null);
    try {
      await api.post(`/api/v1/courses/${course.id}/path`, { inPath: !course.inPath });
      await resource.reload();
    } catch (requestError) {
      setError(messageOf(requestError));
    }
  };
  return (
    <WorkspaceLayout title="Learning catalogue">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {error && <Notice>{error}</Notice>}
      {resource.data?.map((course) => <Panel key={course.id}><div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-semibold">{course.title}</h2><p className="mt-1 text-sm text-slate-600">{course.provider} · {course.level} · {course.durationMinutes} min · {course.moduleCount} modules</p></div><Link className={secondaryClass} to={`/app/courses/${course.id}`}>Open course</Link></div><p className="mt-3 text-sm">{course.summary}</p><p className="mt-2 text-xs text-slate-500">{course.illustrative ? 'Illustrative sample catalogue' : course.catalogueSource}</p><button className={`${course.inPath ? secondaryClass : buttonClass} mt-4`} type="button" onClick={() => void addToPath(course)}>{course.inPath ? 'Remove from learning path' : 'Add to learning path'}</button></Panel>)}
      {resource.data?.length === 0 && <Panel>No published courses are available.</Panel>}
    </WorkspaceLayout>
  );
}

function CourseDetailPage() {
  const { id = '' } = useParams();
  const resource = useResource<CourseDto>(`/api/v1/courses/${id}`);
  const [error, setError] = useState<string | null>(null);
  const update = async (inPath: boolean, completedModules?: number[]) => {
    if (!resource.data) return;
    setError(null);
    try {
      if (completedModules) {
        await api.put<CourseDto>(`/api/v1/courses/${id}/progress`, { completedModules });
      } else {
        await api.post<CourseDto>(`/api/v1/courses/${id}/path`, { inPath });
      }
      await resource.reload();
    } catch (requestError) {
      setError(messageOf(requestError));
    }
  };
  return (
    <WorkspaceLayout title={resource.data?.title || 'Course details'}>
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {error && <Notice>{error}</Notice>}
      {resource.data && <Panel>
        <p>{resource.data.summary}</p><p className="mt-2 text-sm text-slate-600">{resource.data.provider} · {resource.data.level} · {resource.data.durationMinutes} minutes</p>
        <p className="mt-2 text-sm">Competencies: {resource.data.competencies.map((competency) => competency.name).join(', ') || 'Not specified'}</p>
        <p className="mt-1 text-sm">Progress: {resource.data.progressPercent}%</p>
        {resource.data.externalUrl && <a className="mt-3 inline-block text-indigo-700 underline" href={resource.data.externalUrl} target="_blank" rel="noreferrer">Open verified course provider</a>}
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className={buttonClass} onClick={() => void update(!resource.data!.inPath)}>{resource.data.inPath ? 'Remove from path' : 'Add to path'}</button>
          <button type="button" className={secondaryClass} disabled={resource.data.completedModules.length >= resource.data.moduleCount} onClick={() => void update(true, [...resource.data!.completedModules, resource.data!.completedModules.length])}>Mark next module complete</button>
        </div>
      </Panel>}
    </WorkspaceLayout>
  );
}

function QuizzesPage() {
  const resource = useResource<QuizSummaryDto[]>('/api/v1/quizzes');
  return (
    <WorkspaceLayout title="Published quizzes">
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data?.map((quiz) => <Panel key={quiz.id} className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">{quiz.title}</h2><p className="mt-1 text-sm text-slate-600">{quiz.questionCount} questions · pass mark {quiz.passThresholdPercent}% · {quiz.attemptsUsed}/{quiz.maxAttempts} attempts used</p></div><Link className={buttonClass} to={`/app/quizzes/${quiz.id}`}>Open quiz</Link></Panel>)}
      {resource.data?.length === 0 && <Panel>No published quizzes are available.</Panel>}
    </WorkspaceLayout>
  );
}

function QuizAttemptPage() {
  const { id = '' } = useParams();
  const resource = useResource<QuizDetailLearnerDto>(`/api/v1/quizzes/${id}`);
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async () => {
    if (!resource.data || Object.keys(answers).length !== resource.data.questions.length) {
      setError('Please answer every question before submitting.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await api.post<QuizAttemptResultDto>(`/api/v1/quizzes/${id}/attempts`, {
        answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({ questionId: Number(questionId), selectedOptionIndex })),
      });
      navigate(`/app/quiz-results/${result.attemptId}`);
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setBusy(false);
    }
  };
  return (
    <WorkspaceLayout title={resource.data?.title || 'Quiz'}>
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data && <Notice tone="info">Answers and explanations are revealed only after server-side submission. {resource.data.attemptsUsed} of {resource.data.maxAttempts} attempts used.</Notice>}
      {error && <Notice>{error}</Notice>}
      {resource.data?.questions.map((question, index) => <Panel key={question.id}><p className="text-xs font-semibold uppercase text-indigo-700">Question {index + 1} of {resource.data!.questions.length}</p><h2 className="mt-2 font-semibold">{question.stem}</h2><fieldset className="mt-4 space-y-2"><legend className="sr-only">Select an answer</legend>{question.options.map((option, optionIndex) => <label key={optionIndex} className="flex gap-3 rounded-lg border border-slate-200 p-3"><input type="radio" name={`quiz-${question.id}`} checked={answers[question.id] === optionIndex} onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} /><span className="text-sm">{option}</span></label>)}</fieldset></Panel>)}
      {resource.data && <div className="flex justify-end"><button type="button" className={buttonClass} disabled={busy} onClick={() => void submit()}>{busy ? 'Submitting…' : 'Submit quiz'}</button></div>}
    </WorkspaceLayout>
  );
}

function QuizResultPage() {
  const { attemptId = '' } = useParams();
  const resource = useResource<QuizAttemptResultDto>(`/api/v1/quizzes/attempts/${attemptId}`);
  return <WorkspaceLayout title="Quiz result"><ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data && <><Panel><h2 className="text-xl font-semibold">{resource.data.quizTitle}</h2><p className="mt-2 text-3xl font-bold">{resource.data.scorePercent}%</p><p>{resource.data.passed ? 'Passed' : 'Not passed'} · {resource.data.correctCount}/{resource.data.totalQuestions} correct</p></Panel>{resource.data.items.map((item) => <Panel key={item.questionId}><h3 className="font-semibold">{item.stem}</h3><p className="mt-2 text-sm">Your answer: {item.options[item.selectedOptionIndex]}</p><p className="text-sm">Correct answer: {item.options[item.correctOptionIndex]}</p>{item.explanation && <p className="mt-2 text-sm text-slate-600">{item.explanation}</p>}{item.sourceEvidence && <p className="mt-2 text-xs text-slate-500">Source evidence: {item.sourceEvidence}</p>}</Panel>)}</>}</WorkspaceLayout>;
}

function AdminAnalyticsPage() {
  const resource = useResource<AdminAnalyticsDto>('/api/v1/admin/analytics');
  const integrations = useResource<IntegrationStatusDto[]>('/api/v1/integrations/status');
  return (
    <WorkspaceLayout title="Aggregate analytics">
      <ResourceStatus loading={resource.loading || integrations.loading} error={resource.error || integrations.error} retry={() => { void resource.reload(); void integrations.reload(); }} />
      {resource.data && <>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><Metric label="Active learners" value={resource.data.totalLearners} /><Metric label="Assessment submissions" value={resource.data.totalAssessmentsSubmitted} /><Metric label="Quiz submissions" value={resource.data.totalQuizzesSubmitted} /><Metric label="Published courses" value={resource.data.publishedCoursesCount} /><Metric label="Published quizzes" value={resource.data.publishedQuizzesCount} /><Metric label="Questions awaiting review" value={resource.data.pendingReviewDraftsCount} /></div>
        <Panel><h2 className="font-semibold">Common skill gaps</h2>{resource.data.topSkillGaps.map((gap) => <p key={gap.competencyName} className="mt-2 text-sm">{gap.competencyName} · {gap.learnersWithGap} learners · average {gap.averageScore}%</p>)}{!resource.data.topSkillGaps.length && <p className="mt-2 text-sm text-slate-600">No gap data is available yet.</p>}</Panel>
        <Panel><h2 className="font-semibold">Course use</h2>{resource.data.courseUsage.map((course) => <p key={course.courseId} className="mt-2 text-sm">{course.title} · {course.learnersInPath} learning paths · {course.completions} completions</p>)}</Panel>
      </>}
      {integrations.data && <Panel><h2 className="font-semibold">Training ecosystem adapters</h2>{integrations.data.map((integration) => <div key={integration.provider} className="mt-3 border-t border-slate-100 pt-3"><p className="font-semibold">{integration.provider} · {integration.mode}</p><p className="text-sm text-slate-600">{integration.requirementsSummary}</p><p className="text-xs text-slate-500">{integration.sampleItemCount} illustrative sample items · Live integration: {integration.liveIntegration ? 'enabled' : 'not connected'}</p></div>)}</Panel>}
    </WorkspaceLayout>
  );
}

function AdminCompetenciesPage() {
  const framework = useResource<{ categories: Array<{ id: number; name: string }>; competencies: CompetencyDto[] }>('/api/v1/competencies');
  const [categoryId, setCategoryId] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [targetLevel, setTargetLevel] = useState('3');
  const [jobRole, setJobRole] = useState('Statistical Officer');
  const [targetCompetency, setTargetCompetency] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const create = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setNotice(null);
    try {
      await api.post('/api/v1/admin/competencies', { categoryId: Number(categoryId), code, name, description, defaultTargetLevel: Number(targetLevel) });
      setCode(''); setName(''); setDescription('');
      setNotice('Competency created.');
      await framework.reload();
    } catch (error) { setNotice(messageOf(error)); }
    finally { setBusy(false); }
  };
  const saveTarget = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setNotice(null);
    try {
      await api.put('/api/v1/admin/competencies/role-targets', { jobRole, competencyId: Number(targetCompetency), targetLevel: Number(targetLevel) });
      setNotice(`Target saved for ${jobRole}.`);
    } catch (error) { setNotice(messageOf(error)); }
    finally { setBusy(false); }
  };
  const toggleActive = async (competency: CompetencyDto) => {
    if (!window.confirm(`${competency.active ? 'Deactivate' : 'Reactivate'} ${competency.name}?`)) return;
    try {
      await api.put(`/api/v1/admin/competencies/${competency.id}`, {
        name: competency.name,
        description: competency.description,
        defaultTargetLevel: competency.defaultTargetLevel,
        active: !competency.active,
      });
      await framework.reload();
    } catch (error) { setNotice(messageOf(error)); }
  };
  return (
    <WorkspaceLayout title="Competency management">
      <ResourceStatus loading={framework.loading} error={framework.error} retry={() => void framework.reload()} />
      {notice && <Notice tone={notice.includes('created') || notice.includes('saved') ? 'success' : 'error'}>{notice}</Notice>}
      <Panel><h2 className="font-semibold">Add a competency</h2><form onSubmit={(event) => void create(event)} className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-sm">Category<select className={`${fieldClass} mt-1`} value={categoryId} onChange={(event) => setCategoryId(event.target.value)} required><option value="">Select category</option>{framework.data?.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label><label className="text-sm">Code<input className={`${fieldClass} mt-1`} value={code} onChange={(event) => setCode(event.target.value)} required maxLength={64} /></label><label className="text-sm">Name<input className={`${fieldClass} mt-1`} value={name} onChange={(event) => setName(event.target.value)} required maxLength={150} /></label><label className="text-sm">Default target level<select className={`${fieldClass} mt-1`} value={targetLevel} onChange={(event) => setTargetLevel(event.target.value)}>{[1, 2, 3, 4, 5].map((level) => <option key={level}>{level}</option>)}</select></label><label className="text-sm sm:col-span-2">Description<textarea className={`${fieldClass} mt-1`} value={description} onChange={(event) => setDescription(event.target.value)} maxLength={1000} rows={2} /></label><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy}>Create competency</button></form></Panel>
      <Panel><h2 className="font-semibold">Role proficiency target</h2><form onSubmit={(event) => void saveTarget(event)} className="mt-3 grid gap-3 sm:grid-cols-3"><label className="text-sm">Job role<input className={`${fieldClass} mt-1`} value={jobRole} onChange={(event) => setJobRole(event.target.value)} required maxLength={150} /></label><label className="text-sm">Competency<select className={`${fieldClass} mt-1`} value={targetCompetency} onChange={(event) => setTargetCompetency(event.target.value)} required><option value="">Select competency</option>{framework.data?.competencies.map((competency) => <option key={competency.id} value={competency.id}>{competency.name}</option>)}</select></label><label className="text-sm">Target level<select className={`${fieldClass} mt-1`} value={targetLevel} onChange={(event) => setTargetLevel(event.target.value)}>{[1, 2, 3, 4, 5].map((level) => <option key={level}>{level}</option>)}</select></label><button className={`${buttonClass} sm:col-span-3 sm:justify-self-start`} disabled={busy}>Save role target</button></form></Panel>
      <Panel><h2 className="font-semibold">Configured competencies</h2>{framework.data?.competencies.map((competency) => <div key={competency.id} className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3"><div><p className="font-semibold">{competency.name} <span className="text-xs text-slate-500">({competency.code})</span></p><p className="text-sm text-slate-600">{competency.categoryName} · default target {competency.defaultTargetLevel}/5 · {competency.active ? 'Active' : 'Inactive'}</p></div><button type="button" className={secondaryClass} onClick={() => void toggleActive(competency)}>{competency.active ? 'Deactivate' : 'Reactivate'}</button></div>)}</Panel>
      <p className="text-xs text-slate-500">The bundled framework is illustrative and does not represent an official MoSPI standard.</p>
    </WorkspaceLayout>
  );
}

function AdminAssessmentsPage() {
  const assessments = useResource<AssessmentSummaryDto[]>('/api/v1/assessments');
  const framework = useResource<{ competencies: CompetencyDto[] }>('/api/v1/competencies');
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [competencyId, setCompetencyId] = useState('');
  const [stem, setStem] = useState('');
  const [options, setOptions] = useState('');
  const [correctIndex, setCorrectIndex] = useState('0');
  const [explanation, setExplanation] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const create = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setNotice(null);
    try {
      const created = await api.post<AssessmentSummaryDto>('/api/v1/admin/assessments', { code, title, description: 'Trainer-managed competency assessment.' });
      setCode(''); setTitle(''); setSelectedId(String(created.id));
      setNotice('Assessment created.');
      await assessments.reload();
    } catch (error) { setNotice(messageOf(error)); }
    finally { setBusy(false); }
  };
  const addQuestion = async (event: React.FormEvent) => {
    event.preventDefault();
    const optionList = options.split('\n').map((option) => option.trim()).filter(Boolean);
    if (optionList.length < 2 || Number(correctIndex) < 0 || Number(correctIndex) >= optionList.length) {
      setNotice('Provide 2–6 options and a valid correct-option index.');
      return;
    }
    setBusy(true); setNotice(null);
    try {
      await api.post(`/api/v1/admin/assessments/${selectedId}/questions`, {
        competencyId: Number(competencyId), stem, options: optionList,
        correctOptionIndex: Number(correctIndex), explanation, difficultyLevel: 3,
      });
      setStem(''); setOptions(''); setExplanation('');
      setNotice('Question added. The assessment version was incremented.');
      await assessments.reload();
    } catch (error) { setNotice(messageOf(error)); }
    finally { setBusy(false); }
  };
  return (
    <WorkspaceLayout title="Assessment management">
      <ResourceStatus loading={assessments.loading || framework.loading} error={assessments.error || framework.error} retry={() => { void assessments.reload(); void framework.reload(); }} />
      {notice && <Notice tone={notice.includes('created') || notice.includes('added') ? 'success' : 'error'}>{notice}</Notice>}
      <Panel><h2 className="font-semibold">Create assessment</h2><form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(event) => void create(event)}><label className="text-sm">Code<input className={`${fieldClass} mt-1`} value={code} onChange={(event) => setCode(event.target.value)} maxLength={64} required /></label><label className="text-sm">Title<input className={`${fieldClass} mt-1`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required /></label><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy}>Create assessment</button></form></Panel>
      <Panel><h2 className="font-semibold">Add an assessment question</h2><form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(event) => void addQuestion(event)}><label className="text-sm">Assessment<select className={`${fieldClass} mt-1`} value={selectedId} onChange={(event) => setSelectedId(event.target.value)} required><option value="">Select assessment</option>{assessments.data?.map((assessment) => <option key={assessment.id} value={assessment.id}>{assessment.title} · v{assessment.version}</option>)}</select></label><label className="text-sm">Competency<select className={`${fieldClass} mt-1`} value={competencyId} onChange={(event) => setCompetencyId(event.target.value)} required><option value="">Select competency</option>{framework.data?.competencies.map((competency) => <option key={competency.id} value={competency.id}>{competency.name}</option>)}</select></label><label className="text-sm sm:col-span-2">Question<input className={`${fieldClass} mt-1`} value={stem} onChange={(event) => setStem(event.target.value)} required /></label><label className="text-sm sm:col-span-2">Options (one per line)<textarea className={`${fieldClass} mt-1`} rows={4} value={options} onChange={(event) => setOptions(event.target.value)} required /></label><label className="text-sm">Correct option index (0-based)<input className={`${fieldClass} mt-1`} type="number" min={0} value={correctIndex} onChange={(event) => setCorrectIndex(event.target.value)} /></label><label className="text-sm">Explanation<input className={`${fieldClass} mt-1`} value={explanation} onChange={(event) => setExplanation(event.target.value)} /></label><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy || !selectedId}>Add question</button></form></Panel>
      <Panel><h2 className="font-semibold">Available assessments</h2>{assessments.data?.map((assessment) => <p key={assessment.id} className="mt-3 border-t border-slate-100 pt-3 text-sm">{assessment.title} · {assessment.questionCount} questions · version {assessment.version}</p>)}</Panel>
    </WorkspaceLayout>
  );
}

function AdminCoursesPage() {
  const courses = useResource<CourseDto[]>('/api/v1/admin/courses');
  const framework = useResource<{ competencies: CompetencyDto[] }>('/api/v1/competencies');
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [provider, setProvider] = useState('Skill Intelligence Sample Catalogue');
  const [level, setLevel] = useState('Foundational');
  const [duration, setDuration] = useState('60');
  const [moduleCount, setModuleCount] = useState('3');
  const [competencyIds, setCompetencyIds] = useState<number[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const create = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setNotice(null);
    try {
      await api.post('/api/v1/admin/courses', {
        code, title, summary, provider, level, durationMinutes: Number(duration),
        deliveryMode: 'Self-paced online', moduleCount: Number(moduleCount), competencyIds,
      });
      setCode(''); setTitle(''); setSummary(''); setCompetencyIds([]);
      setNotice('Draft course created.');
      await courses.reload();
    } catch (error) { setNotice(messageOf(error)); }
    finally { setBusy(false); }
  };
  const changeStatus = async (course: CourseDto) => {
    const status = course.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    const action = status === 'DRAFT' ? 'Unpublish' : 'Publish';
    const impact = status === 'DRAFT' ? 'Learners will no longer see it.' : 'Learners will be able to access it.';
    if (!window.confirm(`${action} ${course.title}? ${impact}`)) return;
    setBusy(true);
    try {
      await api.patch(`/api/v1/admin/courses/${course.id}/status`, { status });
      await courses.reload();
    } catch (error) { setNotice(messageOf(error)); }
    finally { setBusy(false); }
  };
  const toggleCompetency = (id: number) => setCompetencyIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  return (
    <WorkspaceLayout title="Course catalogue management">
      <ResourceStatus loading={courses.loading || framework.loading} error={courses.error || framework.error} retry={() => { void courses.reload(); void framework.reload(); }} />
      {notice && <Notice tone={notice.includes('created') ? 'success' : 'error'}>{notice}</Notice>}
      <Panel><h2 className="font-semibold">Create course</h2><form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(event) => void create(event)}><label className="text-sm">Code<input className={`${fieldClass} mt-1`} value={code} onChange={(event) => setCode(event.target.value)} maxLength={64} required /></label><label className="text-sm">Title<input className={`${fieldClass} mt-1`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required /></label><label className="text-sm">Provider<input className={`${fieldClass} mt-1`} value={provider} onChange={(event) => setProvider(event.target.value)} required /></label><label className="text-sm">Level<select className={`${fieldClass} mt-1`} value={level} onChange={(event) => setLevel(event.target.value)}><option>Foundational</option><option>Intermediate</option><option>Advanced</option></select></label><label className="text-sm">Duration (minutes)<input className={`${fieldClass} mt-1`} type="number" min={10} value={duration} onChange={(event) => setDuration(event.target.value)} required /></label><label className="text-sm">Modules<input className={`${fieldClass} mt-1`} type="number" min={1} value={moduleCount} onChange={(event) => setModuleCount(event.target.value)} required /></label><label className="text-sm sm:col-span-2">Summary<textarea className={`${fieldClass} mt-1`} rows={2} value={summary} onChange={(event) => setSummary(event.target.value)} maxLength={1000} /></label><fieldset className="sm:col-span-2"><legend className="text-sm font-semibold">Competency mappings</legend><div className="mt-2 flex flex-wrap gap-3">{framework.data?.competencies.map((competency) => <label key={competency.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={competencyIds.includes(competency.id)} onChange={() => toggleCompetency(competency.id)} />{competency.name}</label>)}</div></fieldset><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy}>Save draft course</button></form></Panel>
      <Panel><h2 className="font-semibold">Courses</h2>{courses.data?.map((course) => <div key={course.id} className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3"><div><p className="font-semibold">{course.title}</p><p className="text-sm text-slate-600">{course.status} · {course.provider} · {course.competencies.map((item) => item.name).join(', ') || 'No mapped competencies'}</p></div><button type="button" className={course.status === 'PUBLISHED' ? secondaryClass : buttonClass} disabled={busy} onClick={() => void changeStatus(course)}>{course.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}</button></div>)}</Panel>
    </WorkspaceLayout>
  );
}

function MaterialsPage() {
  const resource = useResource<LearningMaterialDto[]>('/api/v1/admin/materials');
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; tone: 'success' | 'error' } | null>(null);
  const upload = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file) { setNotice({ text: 'Choose a PDF, DOCX, PPTX, TXT, SRT, or VTT file first.', tone: 'error' }); return; }
    setBusy(true);
    setNotice(null);
    const body = new FormData();
    body.append('file', file);
    if (title.trim()) body.append('title', title.trim());
    try {
      await api.upload<LearningMaterialDto>('/api/v1/admin/materials', body);
      setFile(null);
      setTitle('');
      setNotice({ text: 'Document uploaded and processed. Review its extracted preview below.', tone: 'success' });
      await resource.reload();
    } catch (error) {
      setNotice({ text: messageOf(error), tone: 'error' });
    } finally {
      setBusy(false);
    }
  };
  return (
    <WorkspaceLayout title="Learning materials">
      <Panel><h2 className="font-semibold">Upload learning material</h2><p className="mt-1 text-sm text-slate-600">Supported: PDF, DOCX, PPTX, TXT, and video transcript/caption files (SRT/VTT). Files are stored privately and extracted text stays in the backend. When enabled, Ollama processes the text locally.</p><form onSubmit={(event) => void upload(event)} className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-sm">Title (optional)<input className={`${fieldClass} mt-1`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} /></label><label className="text-sm">Document, presentation, transcript or captions<input className={`${fieldClass} mt-1`} type="file" accept=".pdf,.docx,.pptx,.txt,.srt,.vtt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain" onChange={(event) => setFile(event.target.files?.[0] || null)} required /></label><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy}>{busy ? 'Uploading…' : 'Upload and extract'}</button></form>{notice && <div className="mt-3"><Notice tone={notice.tone}>{notice.text}</Notice></div>}</Panel>
      <ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />
      {resource.data?.map((material) => <Panel key={material.id}><h2 className="font-semibold">{material.title}</h2><p className="mt-1 text-sm text-slate-600">{material.originalFilename} · {material.fileSizeBytes} bytes · {material.pageCount} pages · {material.extractedCharCount} extracted characters · {material.processingStatus}</p><p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{material.extractedPreview || 'No text could be extracted (scanned or empty document).'}</p></Panel>)}
      {resource.data?.length === 0 && !resource.loading && <Panel>No learning materials uploaded yet.</Panel>}
    </WorkspaceLayout>
  );
}

function AdminQuizzesPage() {
  const quizzes = useResource<QuizSummaryDto[]>('/api/v1/admin/quizzes');
  const materials = useResource<LearningMaterialDto[]>('/api/v1/admin/materials');
  const competencies = useResource<{ competencies: CompetencyDto[] }>('/api/v1/competencies');
  const [title, setTitle] = useState('');
  const [quizId, setQuizId] = useState<number | null>(null);
  const [materialId, setMaterialId] = useState('');
  const [topicHint, setTopicHint] = useState('');
  const [questionCount, setQuestionCount] = useState('5');
  const [competencyId, setCompetencyId] = useState('');
  const [draftStem, setDraftStem] = useState('');
  const [draftOptions, setDraftOptions] = useState('');
  const [draftCorrectIndex, setDraftCorrectIndex] = useState('0');
  const [draftExplanation, setDraftExplanation] = useState('');
  const [draftEvidence, setDraftEvidence] = useState('');
  const [notice, setNotice] = useState<{ text: string; tone: 'success' | 'error' | 'info' } | null>(null);
  const [busy, setBusy] = useState(false);
  const [generatedDraftCount, setGeneratedDraftCount] = useState(0);
  const createQuiz = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true); setNotice(null);
    try {
      const created = await api.post<QuizSummaryDto>('/api/v1/admin/quizzes', {
        title,
        description: 'Trainer-authored quiz. Questions require review before publication.',
        competencyId: competencyId ? Number(competencyId) : null,
        maxAttempts: 3,
        passThresholdPercent: 70,
      });
      setQuizId(created.id); setTitle('');
      setNotice({ text: `Draft quiz created (ID ${created.id}). Add reviewed questions or request generation below.`, tone: 'success' });
      await quizzes.reload();
    } catch (error) { setNotice({ text: messageOf(error), tone: 'error' }); }
    finally { setBusy(false); }
  };
  const generate = async () => {
    if (!quizId || !materialId) { setNotice({ text: 'Select a draft quiz and learning material first.', tone: 'error' }); return; }
    setBusy(true);
    setGeneratedDraftCount(0);
    try {
      const result = await api.post<AiGenerationResponseDto>(`/api/v1/admin/quizzes/${quizId}/generate-drafts`, { materialId: Number(materialId), topicHint: topicHint.trim() || null, questionCount: Number(questionCount) });
      setGeneratedDraftCount(result.drafts.length);
      setNotice({ text: `${result.providerStatus}: ${result.message}${result.drafts.length ? ` Added ${result.drafts.length} draft question${result.drafts.length === 1 ? '' : 's'} to review.` : ''}`, tone: result.providerStatus === 'CONFIGURED' ? 'success' : 'info' });
    } catch (error) { setNotice({ text: messageOf(error), tone: 'error' }); }
    finally { setBusy(false); }
  };
  const createManualDraft = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!quizId) { setNotice({ text: 'Select a draft quiz first.', tone: 'error' }); return; }
    const options = draftOptions.split('\n').map((option) => option.trim()).filter(Boolean);
    if (options.length < 2 || options.length > 6 || Number(draftCorrectIndex) < 0 || Number(draftCorrectIndex) >= options.length) {
      setNotice({ text: 'Provide 2–6 options and a valid correct-option index.', tone: 'error' });
      return;
    }
    setBusy(true);
    try {
      await api.post(`/api/v1/admin/quizzes/${quizId}/drafts`, {
        competencyId: competencyId ? Number(competencyId) : null,
        stem: draftStem,
        options,
        correctOptionIndex: Number(draftCorrectIndex),
        explanation: draftExplanation,
        sourceEvidence: draftEvidence,
      });
      setDraftStem(''); setDraftOptions(''); setDraftExplanation(''); setDraftEvidence('');
      setNotice({ text: 'Manual question saved as a pending-review draft.', tone: 'success' });
    } catch (error) { setNotice({ text: messageOf(error), tone: 'error' }); }
    finally { setBusy(false); }
  };
  const publish = async (id: number) => {
    if (!window.confirm('Publish this quiz with its approved questions?')) return;
    setBusy(true);
    try {
      await api.post(`/api/v1/admin/quizzes/${id}/publish`);
      setNotice({ text: 'Quiz published. Only approved questions are included.', tone: 'success' });
      await quizzes.reload();
    } catch (error) { setNotice({ text: messageOf(error), tone: 'error' }); }
    finally { setBusy(false); }
  };
  return (
    <WorkspaceLayout title="Quiz authoring">
      <ResourceStatus loading={quizzes.loading || materials.loading || competencies.loading} error={quizzes.error || materials.error || competencies.error} retry={() => { void quizzes.reload(); void materials.reload(); void competencies.reload(); }} />
      {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}
      <Panel><h2 className="font-semibold">Create a draft quiz</h2><form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(event) => void createQuiz(event)}><label className="text-sm">Title<input className={`${fieldClass} mt-1`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required /></label><label className="text-sm">Competency (optional)<select className={`${fieldClass} mt-1`} value={competencyId} onChange={(event) => setCompetencyId(event.target.value)}><option value="">None</option>{competencies.data?.competencies.map((comp) => <option key={comp.id} value={comp.id}>{comp.name}</option>)}</select></label><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy}>{busy ? 'Saving…' : 'Create draft'}</button></form></Panel>
      <Panel><h2 className="font-semibold">Local Ollama question generation</h2><p className="mt-1 text-sm text-slate-600">Run Ollama on the backend machine, then set AI_PROVIDER=ollama and AI_ENABLED=true for the backend. Uploaded text is sent only to its local loopback service. Generated questions include source evidence and need trainer review.</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-sm">Draft quiz<select className={`${fieldClass} mt-1`} value={quizId || ''} onChange={(event) => setQuizId(Number(event.target.value) || null)}><option value="">Select a quiz</option>{quizzes.data?.filter((quiz) => quiz.status === 'DRAFT').map((quiz) => <option key={quiz.id} value={quiz.id}>{quiz.title}</option>)}</select></label><label className="text-sm">Learning material<select className={`${fieldClass} mt-1`} value={materialId} onChange={(event) => setMaterialId(event.target.value)}><option value="">Select material</option>{materials.data?.map((material) => <option key={material.id} value={material.id}>{material.title}</option>)}</select></label><label className="text-sm">Topic hint (optional)<input className={`${fieldClass} mt-1`} value={topicHint} onChange={(event) => setTopicHint(event.target.value)} maxLength={300} placeholder="Focus questions on a section or topic" /></label><label className="text-sm">Question count<input className={`${fieldClass} mt-1`} type="number" min={1} max={15} value={questionCount} onChange={(event) => setQuestionCount(event.target.value)} /></label></div><div className="mt-3 flex flex-wrap items-center gap-3"><button type="button" className={secondaryClass} disabled={busy || !quizId || !materialId} onClick={() => void generate()}>{busy ? 'Generating locally…' : 'Generate draft questions'}</button>{generatedDraftCount > 0 && <Link className="text-sm font-semibold text-indigo-700 underline" to="/admin/question-review">Review {generatedDraftCount} generated draft{generatedDraftCount === 1 ? '' : 's'}</Link>}</div></Panel>
      <Panel><h2 className="font-semibold">Author a question manually</h2><p className="mt-1 text-sm text-slate-600">Manual questions also enter the pending-review queue and must be approved before publishing.</p><form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(event) => void createManualDraft(event)}><label className="text-sm sm:col-span-2">Question<input className={`${fieldClass} mt-1`} value={draftStem} onChange={(event) => setDraftStem(event.target.value)} required /></label><label className="text-sm sm:col-span-2">Options (one per line)<textarea className={`${fieldClass} mt-1`} rows={4} value={draftOptions} onChange={(event) => setDraftOptions(event.target.value)} required /></label><label className="text-sm">Correct option index (0-based)<input className={`${fieldClass} mt-1`} type="number" min={0} value={draftCorrectIndex} onChange={(event) => setDraftCorrectIndex(event.target.value)} /></label><label className="text-sm">Explanation<input className={`${fieldClass} mt-1`} value={draftExplanation} onChange={(event) => setDraftExplanation(event.target.value)} /></label><label className="text-sm sm:col-span-2">Source evidence<textarea className={`${fieldClass} mt-1`} rows={2} value={draftEvidence} onChange={(event) => setDraftEvidence(event.target.value)} /></label><button className={`${buttonClass} sm:col-span-2 sm:justify-self-start`} disabled={busy || !quizId}>Save pending-review question</button></form></Panel>
      <Panel><h2 className="font-semibold">Quizzes</h2>{quizzes.data?.map((quiz) => <div key={quiz.id} className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3"><div><p className="font-semibold">{quiz.title}</p><p className="text-sm text-slate-600">{quiz.status} · {quiz.questionCount} questions · v{quiz.version}</p></div>{quiz.status === 'DRAFT' && <button className={buttonClass} type="button" disabled={busy} onClick={() => void publish(quiz.id)}>Publish approved questions</button>}</div>)}</Panel>
    </WorkspaceLayout>
  );
}

function QuestionReviewPage() {
  const resource = useResource<QuestionDraftDto[]>('/api/v1/admin/question-drafts?status=PENDING_REVIEW');
  const [notice, setNotice] = useState<string | null>(null);
  const review = async (draftId: number, decision: 'APPROVE' | 'REJECT') => {
    setNotice(null);
    try {
      await api.post(`/api/v1/admin/question-drafts/${draftId}/review`, { decision });
      await resource.reload();
    } catch (error) { setNotice(messageOf(error)); }
  };
  return <WorkspaceLayout title="Question review"><p className="text-sm text-slate-600">Check every answer and source before approval. Only approved questions can be included in a published quiz.</p>{notice && <Notice>{notice}</Notice>}<ResourceStatus loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data?.map((draft) => <DraftReviewCard key={draft.id} draft={draft} onSave={async (request) => { await api.put(`/api/v1/admin/question-drafts/${draft.id}`, request); await resource.reload(); }} onReview={(decision) => review(draft.id, decision)} />)}{resource.data?.length === 0 && <Panel>No questions are awaiting review.</Panel>}</WorkspaceLayout>;
}

function DraftReviewCard({ draft, onSave, onReview }: { draft: QuestionDraftDto; onSave: (request: unknown) => Promise<void>; onReview: (decision: 'APPROVE' | 'REJECT') => void }) {
  const [stem, setStem] = useState(draft.stem);
  const [options, setOptions] = useState(draft.options.join('\n'));
  const [correctOptionIndex, setCorrectOptionIndex] = useState(String(draft.correctOptionIndex));
  const [explanation, setExplanation] = useState(draft.explanation || '');
  const [sourceEvidence, setSourceEvidence] = useState(draft.sourceEvidence || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const save = async (): Promise<boolean> => {
    const optionList = options.split('\n').map((option) => option.trim()).filter(Boolean);
    if (optionList.length < 2 || Number(correctOptionIndex) < 0 || Number(correctOptionIndex) >= optionList.length) {
      setError('Provide 2–6 non-empty options and a valid correct-answer index.');
      return false;
    }
    setBusy(true); setError(null);
    try {
      await onSave({ materialId: draft.materialId, competencyId: draft.competencyId, stem, options: optionList, correctOptionIndex: Number(correctOptionIndex), explanation, sourceEvidence });
      return true;
    } catch (saveError) { setError(messageOf(saveError)); }
    finally { setBusy(false); }
    return false;
  };
  return <Panel><p className="text-xs text-slate-500">{draft.providerName || 'Trainer authored'} · {draft.reviewStatus}{draft.modelName ? ` · ${draft.modelName}` : ''}</p><label className="mt-3 block text-sm font-semibold">Question<input className={`${fieldClass} mt-1 font-normal`} value={stem} onChange={(event) => setStem(event.target.value)} /></label><label className="mt-3 block text-sm font-semibold">Options (one per line)<textarea className={`${fieldClass} mt-1 font-normal`} rows={4} value={options} onChange={(event) => setOptions(event.target.value)} /></label><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">Correct option index (0-based)<input className={`${fieldClass} mt-1 font-normal`} type="number" min={0} value={correctOptionIndex} onChange={(event) => setCorrectOptionIndex(event.target.value)} /></label><label className="text-sm font-semibold">Explanation<input className={`${fieldClass} mt-1 font-normal`} value={explanation} onChange={(event) => setExplanation(event.target.value)} /></label></div><label className="mt-3 block text-sm font-semibold">Source evidence<textarea className={`${fieldClass} mt-1 font-normal`} rows={2} value={sourceEvidence} onChange={(event) => setSourceEvidence(event.target.value)} /></label>{error && <div className="mt-3"><Notice>{error}</Notice></div>}<div className="mt-4 flex flex-wrap gap-2"><button type="button" className={secondaryClass} disabled={busy} onClick={() => void save()}>{busy ? 'Saving…' : 'Save edits'}</button><button type="button" className={buttonClass} disabled={busy} onClick={() => { void save().then((saved) => { if (saved) onReview('APPROVE'); }); }}>Save and approve</button><button type="button" className="rounded-lg border border-red-300 px-4 py-2.5 text-sm font-semibold text-red-800 hover:bg-red-50" onClick={() => onReview('REJECT')}>Reject</button></div></Panel>;
}

export {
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
};
