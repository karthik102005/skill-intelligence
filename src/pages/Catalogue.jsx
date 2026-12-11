import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageShell, PageHeading, Card, Badge, FilterPills, SearchInput, EmptyState } from '../components/ui.jsx';
import { COURSES, COMPETENCY_AREAS } from '../data/sample.js';
import { KEYS, useStoredState } from '../data/store.js';

const LEVELS = ['All levels', 'Foundational', 'Intermediate', 'Advanced'];

export default function Catalogue() {
  const [area, setArea] = useState('all');
  const [level, setLevel] = useState('All levels');
  const [query, setQuery] = useState('');
  const [catalogue] = useStoredState(KEYS.courses, COURSES);
  const [path, setPath] = useStoredState(KEYS.path, ['ts-13']);
  const added = useMemo(() => {
    const published = new Set(catalogue.filter((c) => c.status === 'Published').map((c) => c.id));
    return new Set(path.filter((id) => published.has(id)));
  }, [catalogue, path]);

  const courses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogue.filter((c) => c.status === 'Published')
      .filter((c) => area === 'all' || (area === 'recommended' ? c.gap > 0 : c.area === area))
      .filter((c) => level === 'All levels' || c.level === level)
      .filter((c) => !q || `${c.title} ${(c.tags || []).join(' ')} ${c.summary || ''}`.toLowerCase().includes(q))
      .sort((a, b) => b.gap - a.gap);
  }, [catalogue, area, level, query]);

  const toggle = (id) =>
    setPath((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));

  return (
    <PageShell variant="learner" active="catalogue" title="Sample Catalogue">
      <PageHeading
        eyebrow="Personalized Learning"
        badge={`${added.size} in active path`}
        title="Sample Course Catalogue"
        description="Browse sample courses mapped to your competency framework. Courses that close a current skill gap are marked as recommended."
        action={
          <Link to="/skill-gap" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-electric-blue transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">insights</span>
            View Skill Gap Analysis
          </Link>
        }
      />

      <Card className="p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <SearchInput value={query} onChange={setQuery} placeholder="Search courses, topics or tags" />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            aria-label="Filter by level"
            className="rounded-lg border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-light-primary"
          >
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <FilterPills
          value={area}
          onChange={setArea}
          options={[{ value: 'all', label: 'All Areas' }, { value: 'recommended', label: 'Recommended for You' }, ...COMPETENCY_AREAS.map((a) => ({ value: a, label: a }))]}
        />
      </Card>

      {courses.length === 0 ? (
        <EmptyState>No sample courses match these filters.</EmptyState>
      ) : (
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {courses.map((c) => {
            const isAdded = added.has(c.id);
            return (
              <Card key={c.id} className="p-gutter-lg flex flex-col gap-gutter-md hover:-translate-y-0.5 hover:shadow-md transition-transform duration-card-hover ease-card-hover">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <Badge tone="primary">{c.level}</Badge>
                  <span className="font-mono text-label-md text-light-on-surface-variant">{c.duration}</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-lg text-midnight-navy">
                    <Link to={`/courses/${c.id}`} className="hover:text-light-primary transition-colors">{c.title}</Link>
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{c.summary}</p>
                </div>
                <div className="flex flex-wrap gap-gutter-xs">
                  {c.tags.map((t) => <span key={t} className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">{t}</span>)}
                </div>
                {c.gap > 0 && (
                  <div className="p-3 rounded-lg bg-soft-lavender border border-light-primary/20 font-body text-body-sm text-on-soft-lavender">
                    <span className="font-semibold">Why recommended:</span> Addresses your +{c.gap}% skill gap in {c.area}.
                  </div>
                )}
                <div className="mt-auto pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface-variant">{c.modules} modules • {c.area}</span>
                  <div className="flex items-center gap-gutter-xs shrink-0">
                  {isAdded && (
                    <Link to={`/courses/${c.id}`} className="whitespace-nowrap px-3 py-2 rounded font-label text-label-md text-light-primary hover:bg-soft-lavender transition-colors">Open</Link>
                  )}
                  <button
                    type="button"
                    onClick={() => toggle(c.id)}
                    className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                      isAdded ? 'bg-success-container text-on-success-container' : 'bg-light-primary text-light-on-primary hover:bg-electric-blue'
                    }`}
                  >
                    {isAdded ? 'In Path ✓' : 'Add to Path'}
                  </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </section>
      )}

      <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-sm">
        <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">hub</span>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          <span className="font-semibold text-midnight-navy">Sample catalogue.</span> Items shown are illustrative and structured for future interoperability with the iGOT Karmayogi learning ecosystem.
        </p>
      </div>
    </PageShell>
  );
}
