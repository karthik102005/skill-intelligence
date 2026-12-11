import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageShell, PageHeading, Card, Badge, FilterPills, SearchInput, StatCard, EmptyState, PrimaryButton } from '../components/ui.jsx';
import { COURSES, COMPETENCY_AREAS } from '../data/sample.js';
import { KEYS, useStoredState } from '../data/store.js';

const EMPTY = { title: '', area: COMPETENCY_AREAS[0], level: 'Foundational', duration: '' };

export default function TrainerCatalogue() {
  const [courses, setCourses] = useStoredState(KEYS.courses, COURSES);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState(EMPTY);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses
      .filter((c) => filter === 'all' || c.status === filter)
      .filter((c) => !q || `${c.title} ${c.area} ${c.tags.join(' ')}`.toLowerCase().includes(q));
  }, [courses, filter, query]);

  const published = courses.filter((c) => c.status === 'Published').length;
  const totalQuestions = courses.reduce((n, c) => n + c.questions, 0);

  const toggleStatus = (id) =>
    setCourses((cs) => cs.map((c) => (c.id === id ? { ...c, status: c.status === 'Published' ? 'Draft' : 'Published' } : c)));

  const addCourse = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    setCourses((cs) => [
      { ...draft, id: `new-${Date.now()}`, title: draft.title.trim(), duration: draft.duration || '—', modules: 0, tags: [], gap: 0, status: 'Draft', questions: 0, enrolled: 0, summary: '' },
      ...cs,
    ]);
    setDraft(EMPTY);
    setShowForm(false);
    setFilter('all');
  };

  const field = 'w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary';

  return (
    <PageShell variant="trainer" active="catalogue" title="Course Catalogue">
      <PageHeading
        eyebrow="Admin & Trainer Workspace"
        badge="Sample Catalogue"
        title="Course Catalogue"
        description="Manage courses, map them to competencies and publish them to learners. Draft courses stay hidden from learners until published."
        action={<PrimaryButton icon={showForm ? 'close' : 'add'} onClick={() => setShowForm((v) => !v)}>{showForm ? 'Cancel' : 'Add Course'}</PrimaryButton>}
      />

      <section className="grid sm:grid-cols-3 gap-gutter-lg">
        <StatCard label="Published courses" value={`${published} of ${courses.length}`} note="Visible to learners" icon="library_books" />
        <StatCard label="Approved questions" value={totalQuestions} note="Across all course question banks" icon="quiz" iconClass="bg-success-container text-success-green" />
        <StatCard label="Courses without questions" value={courses.filter((c) => c.questions === 0).length} note="Generate drafts in AI Quiz Studio" noteClass="text-warning-amber" icon="auto_awesome" iconClass="bg-warning-container text-warning-amber" />
      </section>

      {showForm && (
        <Card className="p-gutter-lg">
          <form onSubmit={addCourse} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-end">
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-label-md text-midnight-navy">Course Title</span>
              <input autoFocus required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. Sample Survey Estimation" className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Competency Area</span>
              <select value={draft.area} onChange={(e) => setDraft({ ...draft, area: e.target.value })} className={field}>
                {COMPETENCY_AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Level</span>
              <select value={draft.level} onChange={(e) => setDraft({ ...draft, level: e.target.value })} className={field}>
                {['Foundational', 'Intermediate', 'Advanced'].map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Duration</span>
              <input value={draft.duration} onChange={(e) => setDraft({ ...draft, duration: e.target.value })} placeholder="e.g. 2h 30m" className={field} />
            </label>
            <button type="submit" className="sm:col-span-2 lg:col-span-1 lg:col-start-4 py-3 rounded-lg bg-midnight-navy text-on-midnight-navy font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change">
              Save as Draft
            </button>
          </form>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md border-b border-light-outline-variant">
          <FilterPills
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: `All Courses (${courses.length})` },
              { value: 'Published', label: `Published (${published})` },
              { value: 'Draft', label: `Drafts (${courses.length - published})` },
            ]}
          />
          <SearchInput value={query} onChange={setQuery} placeholder="Search courses" />
        </div>

        {visible.length === 0 ? (
          <EmptyState>No courses match these filters.</EmptyState>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-light-surface-container-low">
                <tr className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  <th className="px-gutter-lg py-3 min-w-[280px]">Course</th>
                  <th className="px-gutter-md py-3">Level</th>
                  <th className="px-gutter-md py-3">Duration</th>
                  <th className="px-gutter-md py-3">Questions</th>
                  <th className="px-gutter-md py-3">Enrolled</th>
                  <th className="px-gutter-md py-3">Status</th>
                  <th className="px-gutter-lg py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {visible.map((c) => (
                  <tr key={c.id} className="hover:bg-light-surface transition-colors">
                    <td className="px-gutter-lg py-gutter-md">
                      <p className="font-title text-title-md text-midnight-navy">{c.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{c.area}</p>
                    </td>
                    <td className="px-gutter-md py-gutter-md"><Badge tone="primary">{c.level}</Badge></td>
                    <td className="px-gutter-md py-gutter-md font-mono text-label-md text-light-on-surface whitespace-nowrap">{c.duration}</td>
                    <td className="px-gutter-md py-gutter-md font-mono text-label-md text-light-on-surface">
                      {c.questions === 0 ? <Link to="/trainer/quiz-studio" className="font-label text-label-md text-light-primary hover:underline">Generate</Link> : c.questions}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-mono text-label-md text-light-on-surface">{c.enrolled}</td>
                    <td className="px-gutter-md py-gutter-md"><Badge tone={c.status === 'Published' ? 'success' : 'warning'}>{c.status}</Badge></td>
                    <td className="px-gutter-lg py-gutter-md text-right">
                      <button
                        type="button"
                        onClick={() => toggleStatus(c.id)}
                        className={`px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change ${
                          c.status === 'Published'
                            ? 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                            : 'bg-light-primary text-light-on-primary hover:bg-electric-blue'
                        }`}
                      >
                        {c.status === 'Published' ? 'Unpublish' : 'Publish'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </PageShell>
  );
}
