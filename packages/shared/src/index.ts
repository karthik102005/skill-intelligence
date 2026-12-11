export const BRAND = {
  name: 'Skill Intelligence',
  tagline: 'Discover Your Skills. Identify Your Gaps. Shape Your Growth.',
  promise: 'Smarter assessments. Meaningful learning. Measurable growth.',
} as const;

export const PROFICIENCY_LEVELS = [
  { level: 1, name: 'Awareness', minScore: 0, maxScore: 24 },
  { level: 2, name: 'Basic', minScore: 25, maxScore: 49 },
  { level: 3, name: 'Working Knowledge', minScore: 50, maxScore: 69 },
  { level: 4, name: 'Proficient', minScore: 70, maxScore: 84 },
  { level: 5, name: 'Advanced', minScore: 85, maxScore: 100 },
] as const;

export function getProficiencyLabel(level: number): string {
  return PROFICIENCY_LEVELS.find((item) => item.level === level)?.name ?? 'Awareness';
}

export function formatDurationMinutes(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return '0m';
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hrs === 0) return `${mins}m`;
  return mins === 0 ? `${hrs}h` : `${hrs}h ${mins}m`;
}

export * from './apiClient';
