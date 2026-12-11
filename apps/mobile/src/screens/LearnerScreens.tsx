import React, { useCallback, useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type {
  AssessmentAttemptResultDto,
  AssessmentDetailLearnerDto,
  AssessmentSummaryDto,
  CompetencyGapDto,
  CourseDto,
  LearnerAnalyticsDto,
  QuizAttemptResultDto,
  QuizDetailLearnerDto,
  QuizSummaryDto,
  RecommendationDto,
} from '@skill-intelligence/contracts';
import { ApiClientError } from '@skill-intelligence/shared';
import { Banner, Card, PrimaryButton, ProgressBar, ScreenContainer, SecondaryButton } from '../components/ui';
import { getMobileApi } from '../lib/api';
import { useMobileAuth } from '../context/AuthContext';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, SPACING } from '../theme/tokens';

function useRemote<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getMobileApi().get<T>(path));
    } catch (requestError) {
      setError(requestError instanceof ApiClientError ? requestError.message : 'Unable to reach the backend.');
    } finally {
      setLoading(false);
    }
  }, [path]);
  useEffect(() => { void reload(); }, [reload]);
  return { data, loading, error, reload };
}

function Status({ loading, error, retry }: { loading: boolean; error: string | null; retry: () => void }) {
  if (loading) return <Text accessibilityRole="progressbar" style={styles.muted}>Loading from backend…</Text>;
  if (error) return <><Banner tone="error" message={error} /><SecondaryButton title="Retry" onPress={retry} /></>;
  return null;
}

function ScreenTitle({ title, description }: { title: string; description?: string }) {
  return <View style={styles.heading}><Text style={styles.title}>{title}</Text>{description ? <Text style={styles.muted}>{description}</Text> : null}</View>;
}

function AnswerOption({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.answerOption, selected && styles.answerOptionSelected]}
    >
      <Text style={styles.body}>{`${selected ? '●' : '○'}  ${label}`}</Text>
    </Pressable>
  );
}

type DashboardProps = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;
export function LearnerDashboardScreen({ navigation }: DashboardProps) {
  const { profile } = useMobileAuth();
  const analytics = useRemote<LearnerAnalyticsDto>('/api/v1/analytics/learner');
  const recommendations = useRemote<RecommendationDto[]>('/api/v1/recommendations');
  const working = analytics.loading || recommendations.loading;
  const error = analytics.error || recommendations.error;
  return (
    <ScreenContainer>
      <ScreenTitle title={`Welcome, ${profile?.fullName || 'learner'}`} description="Your learning data is loaded from the Skill Intelligence backend." />
      <Status loading={working} error={error} retry={() => { void analytics.reload(); void recommendations.reload(); }} />
      {analytics.data ? <Card>
        <Text style={styles.cardTitle}>Your progress</Text>
        <Text style={styles.body}>Average competency score: {analytics.data.averageCompetencyScore}%</Text>
        <Text style={styles.body}>Assessed competencies: {analytics.data.assessedCompetenciesCount} of {analytics.data.totalCompetenciesCount}</Text>
        <Text style={styles.body}>Skill gaps: {analytics.data.gapCount}</Text>
        <Text style={styles.body}>Courses in progress: {analytics.data.inProgressCoursesCount}</Text>
      </Card> : null}
      <Card><Text style={styles.cardTitle}>Continue your journey</Text>
        <PrimaryButton title="Competency framework" onPress={() => navigation.navigate('Competencies')} />
        <PrimaryButton title="Take an assessment" onPress={() => navigation.navigate('Assessments')} />
        <PrimaryButton title="Review skill gaps" onPress={() => navigation.navigate('SkillGaps')} />
        <PrimaryButton title="Course recommendations" onPress={() => navigation.navigate('Courses')} />
        <PrimaryButton title="Published quizzes" onPress={() => navigation.navigate('Quizzes')} />
        <SecondaryButton title="Profile" onPress={() => navigation.navigate('Profile')} />
        <SecondaryButton title="Settings" onPress={() => navigation.navigate('Settings')} />
      </Card>
      <Card><Text style={styles.cardTitle}>Recommended next step</Text>
        {recommendations.data?.slice(0, 3).map((recommendation) => <View key={recommendation.course.id} style={styles.listItem}>
          <Text style={styles.bodyStrong}>{recommendation.course.title}</Text>
          <Text style={styles.muted}>{recommendation.reasons[0]}</Text>
          <SecondaryButton title="Open course" onPress={() => navigation.navigate('CourseDetail', { courseId: String(recommendation.course.id) })} />
        </View>)}
        {recommendations.data?.length === 0 ? <Text style={styles.muted}>No recommendations are available yet.</Text> : null}
      </Card>
    </ScreenContainer>
  );
}

type CompetencyProps = NativeStackScreenProps<RootStackParamList, 'Competencies'>;
export function CompetencyOverviewScreen(_props: CompetencyProps) {
  const resource = useRemote<{ categories: Array<{ id: number; name: string; description: string | null; illustrative: boolean }>; competencies: Array<{ id: number; categoryId: number; name: string; description: string | null; defaultTargetLevel: number }> }>('/api/v1/competencies');
  return <ScreenContainer><ScreenTitle title="Competency framework" description="Sample framework data is illustrative and not an official standard." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data?.categories.map((category) => <Card key={category.id}><Text style={styles.cardTitle}>{category.name}</Text>{resource.data?.competencies.filter((item) => item.categoryId === category.id).map((item) => <View key={item.id} style={styles.listItem}><Text style={styles.bodyStrong}>{item.name} · target {item.defaultTargetLevel}/5</Text><Text style={styles.muted}>{item.description || 'No description available.'}</Text></View>)}</Card>)}</ScreenContainer>;
}

type AssessmentsProps = NativeStackScreenProps<RootStackParamList, 'Assessments'>;
export function AssessmentsScreen({ navigation }: AssessmentsProps) {
  const resource = useRemote<AssessmentSummaryDto[]>('/api/v1/assessments');
  return <ScreenContainer><ScreenTitle title="Assessments" description="Answers are graded by the backend and results include explanations after submission." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data?.map((assessment) => <Card key={assessment.id}><Text style={styles.cardTitle}>{assessment.title}</Text><Text style={styles.muted}>{assessment.questionCount} questions · version {assessment.version}</Text><Text style={styles.body}>{assessment.description}</Text><PrimaryButton title="Start assessment" onPress={() => navigation.navigate('AssessmentRun', { assessmentId: String(assessment.id) })} /></Card>)}{resource.data?.length === 0 ? <Card><Text style={styles.muted}>No assessments are available.</Text></Card> : null}</ScreenContainer>;
}

type AssessmentRunProps = NativeStackScreenProps<RootStackParamList, 'AssessmentRun'>;
export function AssessmentRunScreen({ route, navigation }: AssessmentRunProps) {
  const { assessmentId } = route.params;
  const resource = useRemote<AssessmentDetailLearnerDto>(`/api/v1/assessments/${assessmentId}`);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async () => {
    if (!resource.data || Object.keys(answers).length !== resource.data.questions.length) { setError('Answer each question before submitting.'); return; }
    setSubmitting(true); setError(null);
    try {
      const result = await getMobileApi().post<AssessmentAttemptResultDto>(`/api/v1/assessments/${assessmentId}/attempts`, {
        answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({ questionId: Number(questionId), selectedOptionIndex })),
      });
      navigation.replace('AssessmentResult', { attemptId: String(result.attemptId) });
    } catch (requestError) {
      setError(requestError instanceof ApiClientError ? requestError.message : 'Unable to submit assessment.');
    } finally { setSubmitting(false); }
  };
  return <ScreenContainer><ScreenTitle title={resource.data?.title || 'Assessment'} description="Select one answer for every question." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{error ? <Banner tone="error" message={error} /> : null}{resource.data?.questions.map((question, index) => <Card key={question.id}><Text style={styles.kicker}>Question {index + 1} of {resource.data!.questions.length} · {question.competencyName}</Text><Text style={styles.cardTitle}>{question.stem}</Text>{question.options.map((option, optionIndex) => <AnswerOption key={optionIndex} label={option} selected={answers[question.id] === optionIndex} onPress={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} />)}</Card>)}{resource.data ? <PrimaryButton title="Submit assessment" loading={submitting} onPress={() => void submit()} /> : null}</ScreenContainer>;
}

type AssessmentResultProps = NativeStackScreenProps<RootStackParamList, 'AssessmentResult'>;
export function AssessmentResultScreen({ route, navigation }: AssessmentResultProps) {
  const resource = useRemote<AssessmentAttemptResultDto>(`/api/v1/assessments/attempts/${route.params.attemptId}`);
  return <ScreenContainer><ScreenTitle title="Assessment result" /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data ? <><Card><Text style={styles.cardTitle}>{resource.data.assessmentTitle}</Text><Text style={styles.score}>{resource.data.overallScore}%</Text><Text style={styles.body}>{resource.data.correctCount} of {resource.data.totalQuestions} correct · version {resource.data.assessmentVersion}</Text></Card>{resource.data.questionResults.map((item) => <Card key={item.questionId}><Text style={styles.cardTitle}>{item.stem}</Text><Text style={styles.body}>Your answer: {item.options[item.selectedOptionIndex]}</Text><Text style={styles.body}>Correct answer: {item.options[item.correctOptionIndex]}</Text>{item.explanation ? <Text style={styles.muted}>{item.explanation}</Text> : null}</Card>)}<PrimaryButton title="Review skill gaps" onPress={() => navigation.navigate('SkillGaps')} /></> : null}</ScreenContainer>;
}

type GapsProps = NativeStackScreenProps<RootStackParamList, 'SkillGaps'>;
export function SkillGapsScreen(_props: GapsProps) {
  const resource = useRemote<CompetencyGapDto[]>('/api/v1/competencies/gaps');
  return <ScreenContainer><ScreenTitle title="Skill gaps" description="Assessment-only results are provisional until validated evidence exists." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data?.map((gap) => <Card key={gap.competencyId}><Text style={styles.cardTitle}>{gap.competencyName}</Text><Text style={styles.body}>Current: {gap.currentLevelLabel} · Target: {gap.targetLevelLabel}</Text><Text style={styles.body}>Gap: {gap.gapLevels} levels · Evidence: {gap.evidenceSource.replaceAll('_', ' ')}</Text>{gap.provisional ? <Text style={styles.warning}>Provisional assessment evidence</Text> : null}<Text style={styles.muted}>{gap.suggestedAction}</Text></Card>)}</ScreenContainer>;
}

type CoursesProps = NativeStackScreenProps<RootStackParamList, 'Courses'>;
export function CourseRecommendationsScreen({ navigation }: CoursesProps) {
  const resource = useRemote<RecommendationDto[]>('/api/v1/recommendations');
  return <ScreenContainer><ScreenTitle title="Course recommendations" description="Ranked by skill-gap relevance, level fit, prerequisites, and course progress." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data?.map((item) => <Card key={item.course.id}><Text style={styles.cardTitle}>{item.course.title}</Text><Text style={styles.muted}>{item.course.provider} · {item.course.level} · {item.course.durationMinutes} min</Text>{item.reasons.map((reason, index) => <Text key={index} style={styles.body}>• {reason}</Text>)}<PrimaryButton title="Course details" onPress={() => navigation.navigate('CourseDetail', { courseId: String(item.course.id) })} /></Card>)}{resource.data?.length === 0 ? <Card><Text style={styles.muted}>No published courses are available.</Text></Card> : null}</ScreenContainer>;
}

type CourseDetailProps = NativeStackScreenProps<RootStackParamList, 'CourseDetail'>;
export function CourseDetailScreen({ route }: CourseDetailProps) {
  const { courseId } = route.params;
  const resource = useRemote<CourseDto>(`/api/v1/courses/${courseId}`);
  const [error, setError] = useState<string | null>(null);
  const updateProgress = async () => {
    if (!resource.data) return;
    setError(null);
    try {
      const next = resource.data.completedModules.length;
      await getMobileApi().put(`/api/v1/courses/${courseId}/progress`, { completedModules: [...resource.data.completedModules, next] });
      await resource.reload();
    } catch (requestError) { setError(requestError instanceof ApiClientError ? requestError.message : 'Unable to update course progress.'); }
  };
  return <ScreenContainer><ScreenTitle title={resource.data?.title || 'Course details'} /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{error ? <Banner tone="error" message={error} /> : null}{resource.data ? <Card><Text style={styles.body}>{resource.data.summary}</Text><Text style={styles.muted}>{resource.data.provider} · {resource.data.level} · {resource.data.durationMinutes} minutes</Text><Text style={styles.body}>Competencies: {resource.data.competencies.map((item) => item.name).join(', ') || 'Not specified'}</Text><Text style={styles.body}>Progress: {resource.data.progressPercent}%</Text><ProgressBar value={resource.data.progressPercent} /><PrimaryButton title={resource.data.progressPercent >= 100 ? 'Course complete' : 'Mark next module complete'} disabled={resource.data.progressPercent >= 100 || resource.data.completedModules.length >= resource.data.moduleCount} onPress={() => void updateProgress()} /></Card> : null}</ScreenContainer>;
}

type QuizzesProps = NativeStackScreenProps<RootStackParamList, 'Quizzes'>;
export function QuizzesScreen({ navigation }: QuizzesProps) {
  const resource = useRemote<QuizSummaryDto[]>('/api/v1/quizzes');
  return <ScreenContainer><ScreenTitle title="Published quizzes" description="Correct answers are revealed only after submission." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data?.map((quiz) => <Card key={quiz.id}><Text style={styles.cardTitle}>{quiz.title}</Text><Text style={styles.muted}>{quiz.questionCount} questions · pass mark {quiz.passThresholdPercent}% · {quiz.attemptsUsed}/{quiz.maxAttempts} attempts used</Text><PrimaryButton title="Open quiz" onPress={() => navigation.navigate('QuizAttempt', { quizId: String(quiz.id) })} /></Card>)}{resource.data?.length === 0 ? <Card><Text style={styles.muted}>No published quizzes are available.</Text></Card> : null}</ScreenContainer>;
}

type QuizAttemptProps = NativeStackScreenProps<RootStackParamList, 'QuizAttempt'>;
export function QuizAttemptScreen({ route, navigation }: QuizAttemptProps) {
  const { quizId } = route.params;
  const resource = useRemote<QuizDetailLearnerDto>(`/api/v1/quizzes/${quizId}`);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async () => {
    if (!resource.data || Object.keys(answers).length !== resource.data.questions.length) { setError('Answer every question before submitting.'); return; }
    setBusy(true); setError(null);
    try {
      const result = await getMobileApi().post<QuizAttemptResultDto>(`/api/v1/quizzes/${quizId}/attempts`, {
        answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({ questionId: Number(questionId), selectedOptionIndex })),
      });
      navigation.replace('QuizResult', { attemptId: String(result.attemptId) });
    } catch (requestError) { setError(requestError instanceof ApiClientError ? requestError.message : 'Unable to submit quiz.'); }
    finally { setBusy(false); }
  };
  return <ScreenContainer><ScreenTitle title={resource.data?.title || 'Quiz'} description="Answer all questions. Correct answers and explanations appear after submission." /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{error ? <Banner tone="error" message={error} /> : null}{resource.data?.questions.map((question, index) => <Card key={question.id}><Text style={styles.kicker}>Question {index + 1} of {resource.data!.questions.length}</Text><Text style={styles.cardTitle}>{question.stem}</Text>{question.options.map((option, optionIndex) => <AnswerOption key={optionIndex} label={option} selected={answers[question.id] === optionIndex} onPress={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} />)}</Card>)}{resource.data ? <PrimaryButton title="Submit quiz" loading={busy} onPress={() => void submit()} /> : null}</ScreenContainer>;
}

type QuizResultProps = NativeStackScreenProps<RootStackParamList, 'QuizResult'>;
export function QuizResultScreen({ route }: QuizResultProps) {
  const resource = useRemote<QuizAttemptResultDto>(`/api/v1/quizzes/attempts/${route.params.attemptId}`);
  return <ScreenContainer><ScreenTitle title="Quiz result" /><Status loading={resource.loading} error={resource.error} retry={() => void resource.reload()} />{resource.data ? <><Card><Text style={styles.cardTitle}>{resource.data.quizTitle}</Text><Text style={styles.score}>{resource.data.scorePercent}%</Text><Text style={styles.body}>{resource.data.passed ? 'Passed' : 'Not passed'} · {resource.data.correctCount}/{resource.data.totalQuestions} correct</Text></Card>{resource.data.items.map((item) => <Card key={item.questionId}><Text style={styles.cardTitle}>{item.stem}</Text><Text style={styles.body}>Your answer: {item.options[item.selectedOptionIndex]}</Text><Text style={styles.body}>Correct answer: {item.options[item.correctOptionIndex]}</Text>{item.explanation ? <Text style={styles.muted}>{item.explanation}</Text> : null}{item.sourceEvidence ? <Text style={styles.muted}>Source: {item.sourceEvidence}</Text> : null}</Card>)}</> : null}</ScreenContainer>;
}

const styles = StyleSheet.create({
  heading: { gap: SPACING.xs },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '800', color: COLORS.navy },
  cardTitle: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: COLORS.navy },
  body: { fontSize: 14, lineHeight: 20, color: COLORS.text },
  bodyStrong: { fontSize: 14, lineHeight: 20, color: COLORS.navy, fontWeight: '700' },
  muted: { fontSize: 13, lineHeight: 19, color: COLORS.muted },
  kicker: { fontSize: 12, fontWeight: '700', color: COLORS.indigo, textTransform: 'uppercase' },
  score: { fontSize: 30, fontWeight: '800', color: COLORS.indigo },
  warning: { fontSize: 13, fontWeight: '700', color: COLORS.warningText },
  listItem: { gap: SPACING.xs, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: COLORS.border, paddingTop: SPACING.sm },
  answerOption: { minHeight: 48, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: SPACING.md },
  answerOptionSelected: { borderColor: COLORS.indigo, backgroundColor: COLORS.lavender },
});
