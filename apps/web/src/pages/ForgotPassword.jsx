import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from '../components/Logo.jsx';

export default function ForgotPassword() {
  useEffect(() => {
    document.title = 'Password Reset — Skill Intelligence';
  }, []);

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col items-center justify-center px-gutter-md py-gutter-2xl gap-gutter-lg">
      <Link to="/" className="flex items-center gap-gutter-sm">
        <LogoMark />
        <span className="font-headline text-title-lg text-midnight-navy">Skill Intelligence</span>
      </Link>

      <div className="w-full max-w-md bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-[0_8px_24px_rgba(20,33,61,0.08)] p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="w-12 h-12 rounded-full bg-warning-container text-warning-amber flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">mail_lock</span>
        </div>
        <h1 className="font-headline text-headline-sm text-midnight-navy">Email delivery is not configured</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Automated password reset emails are disabled in this environment because an approved SMTP/email delivery provider is not configured.
        </p>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Please contact your organization administrator to reset or provision access safely.
        </p>
        <Link to="/login" className="inline-flex items-center justify-center gap-1 font-label text-label-md text-light-primary hover:underline pt-2">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
