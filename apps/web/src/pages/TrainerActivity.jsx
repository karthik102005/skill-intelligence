import { useMemo, useState } from 'react';
import { PageShell, PageHeading, Card, Badge, FilterPills, SearchInput, StatCard, ProgressBar, EmptyState, PrimaryButton } from '../components/ui.jsx';
import { LEARNERS } from '../data/sample.js';

const STATUS = {
  'on-track': { label: 'On Track', tone: 'success' },
  'needs-support': { label: 'Needs Support', tone: 'warning' },
  inactive: { label: 'Inactive', tone: 'neutral' },
};

function initials(name) {
  return name.split(' ').map((p) => p[0]).join('').slice(0, 2);
}

export default function TrainerActivity() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [nudged, setNudged] = useState(() => new Set());
  const [exported, setExported] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEARNERS.filter((l) => filter === 'all' || l.status === filter).filter(
      (l) => !q || `${l.name} ${l.division} ${l.course}`.toLowerCase().includes(q),
    );
  }, [filter, query]);

  const avgScore = Math.round(LEARNERS.reduce((n, l) => n + l.score, 0) / LEARNERS.length);
  const count = (s) => LEARNERS.filter((l) => l.status === s).length;

  const exportCsv = () => {
    const header = ['Name', 'Division', 'Role', 'Score', 'Priority gaps', 'Current course', 'Progress %', 'Last active', 'Status'];
    const rows = LEARNERS.map((l) => [l.name, l.division, l.role, l.score, l.gaps, l.course, l.progress, l.last, STATUS[l.status].label]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'learner-activity.csv';
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
  };

  return (
    <PageShell variant="trainer" active="activity" title="Learner Activity">
      <PageHeading
        eyebrow="Admin & Trainer Workspace"
        badge="Sample Cohort"
        title="Learner Activity"
        description="Track assessment scores, learning progress and engagement across your cohort, and follow up with learners who need support."
        action={<PrimaryButton icon={exported ? 'check' : 'download'} onClick={exportCsv}>{exported ? 'Report Exported' : 'Export Report'}</PrimaryButton>}
      />

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        <StatCard label="Active learners" value={LEARNERS.length - count('inactive')} note={`of ${LEARNERS.length} enrolled`} icon="groups" />
        <StatCard label="Average competency score" value={`${avgScore} / 100`} note="+4 pts this quarter" noteClass="text-on-success-container" icon="speed" />
        <StatCard label="On track" value={count('on-track')} note="Progressing on their learning path" icon="trending_up" iconClass="bg-success-container text-success-green" />
        <StatCard label="Needs support" value={count('needs-support')} note="Low score or stalled progress" noteClass="text-warning-amber" icon="support_agent" iconClass="bg-warning-container text-warning-amber" />
      </section>

      <Card className="overflow-hidden">
        <div className="p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md border-b border-light-outline-variant">
          <FilterPills
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: `All (${LEARNERS.length})` },
              { value: 'on-track', label: `On Track (${count('on-track')})` },
              { value: 'needs-support', label: `Needs Support (${count('needs-support')})` },
              { value: 'inactive', label: `Inactive (${count('inactive')})` },
            ]}
          />
          <SearchInput value={query} onChange={setQuery} placeholder="Search learners or divisions" />
        </div>

        {visible.length === 0 ? (
          <EmptyState>No learners match these filters.</EmptyState>
        ) : (
          <ul className="divide-y divide-light-outline-variant">
            {visible.map((l) => {
              const s = STATUS[l.status];
              const isNudged = nudged.has(l.name);
              return (
                <li key={l.name} className="p-gutter-lg grid gap-gutter-md lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_auto] lg:items-center hover:bg-light-surface transition-colors">
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <div className="w-10 h-10 rounded-full bg-midnight-navy text-on-midnight-navy flex items-center justify-center font-label text-label-md shrink-0">{initials(l.name)}</div>
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-midnight-navy">{l.name}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">{l.role} • {l.division}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <p className="font-body text-body-sm text-light-on-surface truncate">{l.course}</p>
                      <span className="font-mono text-label-md text-light-on-surface-variant">{l.progress}%</span>
                    </div>
                    <ProgressBar value={l.progress} tone={l.status === 'on-track' ? 'success' : 'primary'} />
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Score <span className="font-mono text-midnight-navy">{l.score}</span> • {l.gaps} priority gaps • Active {l.last}
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-sm lg:justify-end">
                    <Badge tone={s.tone}>{s.label}</Badge>
                    {l.status !== 'on-track' && (
                      <button
                        type="button"
                        onClick={() => setNudged((n) => new Set(n).add(l.name))}
                        disabled={isNudged}
                        className={`whitespace-nowrap px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change ${
                          isNudged ? 'bg-success-container text-on-success-container' : 'border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender hover:border-light-primary'
                        }`}
                      >
                        {isNudged ? 'Reminder Sent ✓' : 'Send Reminder'}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </PageShell>
  );
}
