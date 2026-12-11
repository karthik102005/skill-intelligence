import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import SignIn from './pages/SignIn.jsx';
import ProfileSetup from './pages/ProfileSetup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Assessment from './pages/Assessment.jsx';
import SkillGap from './pages/SkillGap.jsx';
import QuizStudio from './pages/QuizStudio.jsx';
import Catalogue from './pages/Catalogue.jsx';
import CoursePlayer from './pages/CoursePlayer.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import TrainerFrameworks from './pages/TrainerFrameworks.jsx';
import TrainerCatalogue from './pages/TrainerCatalogue.jsx';
import TrainerActivity from './pages/TrainerActivity.jsx';

const SCREENS = [
  { path: '/', label: 'Landing page' },
  { path: '/signin', label: 'Sign in' },
  { path: '/forgot-password', label: 'Reset password' },
  { path: '/profile-setup', label: 'Profile setup' },
  { path: '/dashboard', label: 'Learner dashboard' },
  { path: '/assessment', label: 'Competency assessment' },
  { path: '/skill-gap', label: 'Skill gap & learning' },
  { path: '/catalogue', label: 'Sample catalogue' },
  { path: '/courses/ts-13', label: 'Course: Time Series' },
  { path: '/trainer/frameworks', label: 'Trainer: Competency frameworks' },
  { path: '/trainer/catalogue', label: 'Trainer: Course catalogue' },
  { path: '/trainer/quiz-studio', label: 'Trainer: AI quiz studio' },
  { path: '/trainer/activity', label: 'Trainer: Learner activity' },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function ScreenSwitcher() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <div className="fixed bottom-gutter-md right-gutter-md z-[100] flex flex-col items-end gap-gutter-sm font-body">
      {open && (
        <nav className="w-64 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-sm shadow-[0_12px_32px_rgba(20,33,61,0.16)]">
          <p className="px-gutter-sm pb-gutter-xs pt-1 font-label text-label-sm uppercase text-light-on-surface-variant">Screens</p>
          {SCREENS.map((s) => (
            <button
              key={s.path}
              type="button"
              onClick={() => { setOpen(false); navigate(s.path); }}
              className={`block w-full rounded px-gutter-sm py-2 text-left font-label text-label-lg transition-colors duration-state-change ${
                pathname === s.path ? 'bg-soft-lavender text-light-primary' : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Switch screen"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-midnight-navy text-on-midnight-navy shadow-lg hover:bg-light-primary transition-colors duration-state-change"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{open ? 'close' : 'apps'}</span>
      </button>
    </div>
  );
}

const BASE = import.meta.env.BASE_URL;
const ROOT = BASE.slice(0, -1);
const isPrefixed = (href) => href === ROOT || href.startsWith(BASE);

export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Prefix markup links with the deploy sub-path so new-tab and copied links stay inside the app.
  useEffect(() => {
    if (!ROOT) return;
    document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const href = a.getAttribute('href');
      if (!isPrefixed(href)) a.setAttribute('href', ROOT + href);
    });
  }, [pathname]);

  // The page markup uses plain <a href="/route"> links; route them client-side.
  const handleClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    const href = a?.getAttribute('href');
    if (href && href.startsWith('/') && !a.target) {
      e.preventDefault();
      navigate(ROOT && isPrefixed(href) ? href.slice(ROOT.length) || '/' : href);
    }
  };

  return (
    <div onClick={handleClick}>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/courses/:id" element={<CoursePlayer />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/trainer" element={<Navigate to="/trainer/quiz-studio" replace />} />
        <Route path="/trainer/frameworks" element={<TrainerFrameworks />} />
        <Route path="/trainer/catalogue" element={<TrainerCatalogue />} />
        <Route path="/trainer/quiz-studio" element={<QuizStudio />} />
        <Route path="/trainer/activity" element={<TrainerActivity />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScreenSwitcher />
    </div>
  );
}
