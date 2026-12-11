import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import { useAuth } from '../context/AuthContext';

const NAV = {
  learner: {
    label: 'Learner Portal Navigation',
    links: [
      { key: 'overview', to: '/app/dashboard', label: 'Dashboard' },
      { key: 'competencies', to: '/app/competencies', label: 'Competencies' },
      { key: 'assessment', to: '/app/assessments', label: 'Assessments' },
      { key: 'skill-gap', to: '/app/skill-gaps', label: 'Skill Gaps' },
      { key: 'catalogue', to: '/app/recommendations', label: 'Courses' },
      { key: 'quizzes', to: '/app/quizzes', label: 'Quizzes' },
    ],
  },
  trainer: {
    label: 'Admin & Trainer Workspace Navigation',
    links: [
      { key: 'dashboard', to: '/admin/dashboard', label: 'Overview' },
      { key: 'competencies', to: '/admin/competencies', label: 'Competencies' },
      { key: 'catalogue', to: '/admin/courses', label: 'Courses' },
      { key: 'materials', to: '/admin/materials', label: 'Materials' },
      { key: 'quiz-studio', to: '/admin/question-review', label: 'Question Review' },
      { key: 'quizzes', to: '/admin/quizzes', label: 'Quizzes' },
      { key: 'analytics', to: '/admin/analytics', label: 'Analytics' },
    ],
  },
};

function initialsFor(name) {
  if (!name) return 'SI';
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

export default function AppHeader({ variant, active }) {
  const [open, setOpen] = useState(false);
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();
  const { label, links } = NAV[variant] || NAV.learner;

  const displayName = profile?.fullName || user?.fullName || 'Learner';
  const displayRole = profile?.jobRole || user?.role || (variant === 'trainer' ? 'Trainer' : 'Learner');
  const initials = initialsFor(displayName);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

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
            {variant === 'learner' && (
              <Link
                to="/app/profile"
                className="hidden sm:flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant hover:border-light-primary transition-colors"
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center font-label text-label-sm bg-midnight-navy text-on-midnight-navy">
                  {initials}
                </div>
                <div className="leading-tight">
                  <p className="font-label text-label-md text-light-on-surface">{displayName}</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">{displayRole}</p>
                </div>
              </Link>
            )}

            {variant === 'trainer' && (
              <div className="hidden sm:flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant">
                <div className="w-7 h-7 rounded-full flex items-center justify-center font-label text-label-sm bg-light-primary text-light-on-primary">
                  {initials}
                </div>
                <div className="leading-tight">
                  <p className="font-label text-label-md text-light-on-surface">{displayName}</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">{user?.role || 'TRAINER'}</p>
                </div>
              </div>
            )}

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="hidden sm:inline-flex items-center px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container-low"
              >
                Sign out
              </button>
            )}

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
              {variant === 'learner' && (
                <Link
                  to="/app/profile"
                  onClick={() => setOpen(false)}
                  className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender"
                >
                  Profile
                </Link>
              )}
              {user && (
                <button
                  type="button"
                  onClick={() => { setOpen(false); handleLogout(); }}
                  className="text-left font-label text-label-lg text-red-700 px-3 py-2.5 rounded hover:bg-red-50"
                >
                  Sign out
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
