import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { profileRole } from '../data/store.js';

const NAV = {
  learner: {
    label: 'Learner Portal Navigation',
    links: [
      { key: 'overview', to: '/dashboard', label: 'Overview' },
      { key: 'assessment', to: '/assessment', label: 'Competency Assessment' },
      { key: 'skill-gap', to: '/skill-gap', label: 'Skill Gap & Learning' },
      { key: 'catalogue', to: '/catalogue', label: 'Sample Catalogue' },
    ],
    user: { initials: 'AS', name: 'Ananya Sharma', role: 'Senior Statistical Officer', avatar: 'bg-midnight-navy text-on-midnight-navy' },
  },
  trainer: {
    label: 'Trainer Workspace Navigation',
    links: [
      { key: 'frameworks', to: '/trainer/frameworks', label: 'Competency Frameworks' },
      { key: 'catalogue', to: '/trainer/catalogue', label: 'Course Catalogue' },
      { key: 'quiz-studio', to: '/trainer/quiz-studio', label: 'AI Quiz Studio' },
      { key: 'activity', to: '/trainer/activity', label: 'Learner Activity' },
    ],
    user: { initials: 'RN', name: 'Dr. Rajesh Nair', role: 'Lead Statistical Trainer', avatar: 'bg-light-primary text-light-on-primary' },
  },
};

export default function AppHeader({ variant, active }) {
  const [open, setOpen] = useState(false);
  const { label, links } = NAV[variant];
  const user = variant === 'learner' ? { ...NAV.learner.user, role: profileRole(NAV.learner.user.role) } : NAV[variant].user;

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex items-center justify-between h-16 gap-gutter-md">
          <Logo />

          <nav aria-label={label} className="hidden lg:flex items-center gap-gutter-xs">
            {links.map((l) => (
              <Link
                key={l.key}
                to={l.to}
                aria-current={l.key === active ? 'page' : undefined}
                className={
                  l.key === active
                    ? 'font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2 rounded'
                    : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors'
                }
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <div className="hidden sm:flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-label text-label-sm ${user.avatar}`}>{user.initials}</div>
              <div className="leading-tight">
                <p className="font-label text-label-md text-light-on-surface">{user.name}</p>
                <p className="font-body text-label-sm text-light-on-surface-variant">{user.role}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{open ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden pb-gutter-md border-t border-light-outline-variant pt-gutter-sm">
            <nav aria-label={`Mobile ${label}`} className="flex flex-col gap-gutter-xs">
              {links.map((l) => (
                <Link
                  key={l.key}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={
                    l.key === active
                      ? 'font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2.5 rounded'
                      : 'font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender'
                  }
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
