import { Link, useParams } from 'react-router-dom';
import { PageShell, PageHeading, Card, Badge, ProgressBar, EmptyState } from '../components/ui.jsx';
import { COURSES } from '../data/sample.js';
import { KEYS, useStoredState } from '../data/store.js';

const TOPICS = ['Concepts & Definitions', 'Data Sources & Preparation', 'Methods in Practice', 'Worked Example', 'Quality Checks & Validation', 'Case Study', 'Reporting & Dissemination'];
const DEFAULT_PROGRESS = { 'ts-13': [0, 1] };

export default function CoursePlayer() {
  const { id } = useParams();
  const [catalogue] = useStoredState(KEYS.courses, COURSES);
  const [path, setPath] = useStoredState(KEYS.path, ['ts-13']);
  const [progress, setProgress] = useStoredState(KEYS.progress, DEFAULT_PROGRESS);
  const course = catalogue.find((c) => c.id === id && c.status === 'Published');

  if (!course) {
    return (
      <PageShell variant="learner" active="catalogue" title="Course Not Found">
        <EmptyState>
          This course is not available.{' '}
          <Link to="/catalogue" className="text-light-primary font-semibold hover:underline">Back to the catalogue</Link>
        </EmptyState>
      </PageShell>
    );
  }

  const modules = Array.from({ length: course.modules || 0 }, (_, i) => `${TOPICS[i % TOPICS.length]}`);
  const done = new Set(progress[course.id] || []);
  const percent = modules.length ? Math.round((done.size / modules.length) * 100) : 0;
  const inPath = path.includes(course.id);
  const next = modules.findIndex((_, i) => !done.has(i));

  const toggle = (i) => {
    const nextDone = new Set(done);
    nextDone.has(i) ? nextDone.delete(i) : nextDone.add(i);
    setProgress((p) => ({ ...p, [course.id]: [...nextDone].sort((a, b) => a - b) }));
    if (!inPath) setPath((p) => [...p, course.id]);
  };

  return (
    <PageShell variant="learner" active="catalogue" title={course.title}>
      <PageHeading
        eyebrow={course.area}
        badge={`${course.level} • ${course.duration}`}
        title={course.title}
        description={course.summary}
        action={
          inPath ? (
            <div className="self-start sm:self-auto">
              <Badge tone="success">In Active Path</Badge>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setPath((p) => [...p, course.id])}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-electric-blue transition-colors duration-state-change shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
              Add to Active Path
            </button>
          )
        }
      />

      {modules.length === 0 ? (
        <Card className="p-gutter-lg">
          <EmptyState>Modules for this course have not been published yet.</EmptyState>
        </Card>
      ) : (
        <>
        <Card className="p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-title text-title-md text-midnight-navy">Course progress</span>
            <span className="font-mono text-mono-md text-light-primary">{percent}%</span>
          </div>
          <ProgressBar value={percent} tone={percent === 100 ? 'success' : 'primary'} />
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {done.size} of {modules.length} modules complete{next >= 0 ? ` • Up next: Module ${next + 1}` : ' • Course complete'}
          </p>
        </Card>

        <Card className="divide-y divide-light-outline-variant overflow-hidden">
          {modules.map((topic, i) => {
            const isDone = done.has(i);
            return (
              <div key={i} className={`p-gutter-lg flex flex-col sm:flex-row sm:items-center gap-gutter-md ${i === next ? 'bg-soft-lavender/50' : ''}`}>
                <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-mono text-label-md ${isDone ? 'bg-success-container text-on-success-container' : 'bg-light-surface-container-low text-light-on-surface'}`}>
                  {isDone ? <span className="material-symbols-outlined text-title-md" aria-hidden="true">check</span> : String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-midnight-navy">Module {i + 1}: {topic}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{course.tags?.[i % (course.tags.length || 1)] || course.area} • Sample reading and practice</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                    isDone ? 'bg-success-container text-on-success-container' : 'bg-light-primary text-light-on-primary hover:bg-electric-blue'
                  }`}
                >
                  {isDone ? 'Completed ✓' : 'Mark Complete'}
                </button>
              </div>
            );
          })}
        </Card>
        </>
      )}

      <div className="flex flex-wrap gap-gutter-sm">
        <Link to="/assessment" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-soft-lavender hover:border-light-primary transition-colors">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">quiz</span>
          Retake Competency Assessment
        </Link>
        <Link to="/catalogue" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded font-label text-label-lg text-light-primary hover:underline">
          Back to Catalogue
        </Link>
      </div>
    </PageShell>
  );
}
