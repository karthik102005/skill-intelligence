import { useState } from 'react';
import { PageShell, PageHeading, Card, Badge, FilterPills, ProgressBar, StatCard } from '../components/ui.jsx';
import { FRAMEWORKS } from '../data/sample.js';
import { KEYS, useStoredState } from '../data/store.js';

export default function TrainerFrameworks() {
  const [frameworkId, setFrameworkId] = useState(FRAMEWORKS[0].id);
  const [savedTargets, setSavedTargets] = useStoredState(
    KEYS.targets,
    Object.fromEntries(FRAMEWORKS.flatMap((f) => f.competencies.map((c) => [`${f.id}:${c.name}`, c.target]))),
  );
  const [targets, setTargets] = useState(savedTargets);
  const [saved, setSaved] = useState(false);

  const framework = FRAMEWORKS.find((f) => f.id === frameworkId);
  const rows = framework.competencies.map((c) => ({ ...c, target: targets[`${framework.id}:${c.name}`] }));
  const gaps = rows.filter((c) => c.avg < c.target).length;
  const uncovered = rows.filter((c) => c.courses === 0 || c.questions === 0).length;

  const setTarget = (name, value) => {
    setSaved(false);
    setTargets((t) => ({ ...t, [`${framework.id}:${name}`]: value }));
  };

  return (
    <PageShell variant="trainer" active="frameworks" title="Competency Frameworks">
      <PageHeading
        eyebrow="Admin & Trainer Workspace"
        badge="Role Benchmarks"
        title="Competency Frameworks"
        description="Define the target proficiency for each competency by role. Learner skill gaps and course recommendations are calculated against these benchmarks."
        action={
          <button
            type="button"
            onClick={() => {
              setSavedTargets(targets);
              setSaved(true);
            }}
            className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded font-label text-label-lg shadow-sm transition-colors duration-state-change shrink-0 ${
              saved ? 'bg-success-container text-on-success-container' : 'bg-light-primary text-light-on-primary hover:bg-electric-blue'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">{saved ? 'check_circle' : 'save'}</span>
            {saved ? 'Benchmarks Saved' : 'Save Benchmarks'}
          </button>
        }
      />

      <FilterPills value={frameworkId} onChange={setFrameworkId} options={FRAMEWORKS.map((f) => ({ value: f.id, label: f.role }))} />

      <section className="grid sm:grid-cols-3 gap-gutter-lg">
        <StatCard label="Learners on this track" value={framework.learners} note={framework.role} icon="groups" />
        <StatCard label="Competencies below target" value={`${gaps} of ${rows.length}`} note="Based on cohort average score" noteClass="text-warning-amber" icon="troubleshoot" iconClass="bg-warning-container text-warning-amber" />
        <StatCard label="Coverage gaps" value={uncovered} note="Competencies missing courses or approved questions" icon="library_add" iconClass="bg-success-container text-success-green" />
      </section>

      <Card className="p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-sm text-midnight-navy">{framework.role}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">Cohort average compared with role target. Drag a slider to adjust the target.</p>
          </div>
          <div className="flex items-center gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-light-primary" />Cohort average</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-light-outline/40" />Target</span>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {rows.map((c) => {
            const below = c.avg < c.target;
            return (
              <div key={c.name} className="p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface flex flex-col gap-gutter-sm">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-title text-title-md text-midnight-navy">{c.name}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {c.area} • {c.courses} mapped {c.courses === 1 ? 'course' : 'courses'} • {c.questions} approved questions
                    </p>
                  </div>
                  <div className="shrink-0">
                    <Badge tone={below ? 'warning' : 'success'}>{below ? `+${c.target - c.avg}% Gap to Target` : 'On Target'}</Badge>
                  </div>
                </div>
                <ProgressBar value={c.avg} target={c.target} tone={below ? 'primary' : 'success'} />
                <div className="flex items-center gap-gutter-md">
                  <span className="font-mono text-label-md text-light-on-surface-variant whitespace-nowrap">Avg: {c.avg}%</span>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="5"
                    value={c.target}
                    onChange={(e) => setTarget(c.name, Number(e.target.value))}
                    aria-label={`Target for ${c.name}`}
                    className="flex-1 accent-royal-indigo"
                  />
                  <span className="font-mono text-label-md text-midnight-navy whitespace-nowrap">Target: {c.target}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </PageShell>
  );
}
