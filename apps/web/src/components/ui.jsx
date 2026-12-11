import { useEffect } from 'react';
import AppHeader from './AppHeader.jsx';

export function PageShell({ variant, active, title, children }) {
  useEffect(() => {
    document.title = `${title} — Skill Intelligence`;
  }, [title]);
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen flex flex-col overflow-x-hidden">
      <AppHeader variant={variant} active={active} />
      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">{children}</div>
      </main>
    </div>
  );
}

export function PageHeading({ eyebrow, badge, title, description, action }) {
  return (
    <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs max-w-2xl">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-primary">{eyebrow}</span>
          {badge && <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-soft-lavender text-on-soft-lavender">{badge}</span>}
        </div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">{title}</h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{description}</p>
      </div>
      {action}
    </section>
  );
}

export function PrimaryButton({ icon, children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change shrink-0 ${className}`}
      {...props}
    >
      {icon && <span className="material-symbols-outlined text-title-md" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

export function SecondaryButton({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface font-label text-label-md text-light-on-surface hover:bg-soft-lavender hover:border-light-primary transition-colors duration-state-change ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ className = '', children }) {
  return (
    <div className={`bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm ${className}`}>{children}</div>
  );
}

export function StatCard({ label, value, valueClass = 'text-midnight-navy', note, noteClass = 'text-light-on-surface-variant', icon, iconClass = 'bg-soft-lavender text-light-primary' }) {
  return (
    <Card className="p-gutter-lg flex items-start justify-between gap-gutter-md">
      <div className="flex flex-col gap-1">
        <p className="font-label text-label-md text-light-on-surface-variant">{label}</p>
        <p className={`font-headline text-headline-md ${valueClass}`}>{value}</p>
        {note && <p className={`font-body text-body-sm ${noteClass}`}>{note}</p>}
      </div>
      {icon && (
        <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${iconClass}`}>
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{icon}</span>
        </div>
      )}
    </Card>
  );
}

export function FilterPills({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-gutter-sm" role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change ${
            value === o.value
              ? 'bg-midnight-navy text-on-midnight-navy'
              : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SearchInput({ value, onChange, placeholder }) {
  return (
    <label className="relative w-full sm:max-w-sm">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-title-md text-light-on-surface-variant" aria-hidden="true">search</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-lg border-light-outline-variant bg-light-surface-container-lowest pl-10 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary"
      />
    </label>
  );
}

const BADGE = {
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  primary: 'bg-soft-lavender text-on-soft-lavender',
  neutral: 'bg-light-surface-container-low text-light-on-surface',
};

export function Badge({ tone = 'neutral', children }) {
  return <span className={`inline-flex items-center font-label text-label-sm px-2.5 py-1 rounded-full whitespace-nowrap ${BADGE[tone]}`}>{children}</span>;
}

export function ProgressBar({ value, target = null, tone = 'primary' }) {
  const fill = tone === 'success' ? 'bg-success-green' : 'bg-light-primary';
  return (
    <div className="relative h-2 rounded-full bg-light-surface-container-high overflow-hidden">
      {target != null && <div className="absolute inset-y-0 left-0 bg-light-outline/40" style={{ width: `${target}%` }} />}
      <div className={`absolute inset-y-0 left-0 rounded-full ${fill}`} style={{ width: `${value}%` }} />
    </div>
  );
}

export function EmptyState({ children }) {
  return <p className="py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">{children}</p>;
}
