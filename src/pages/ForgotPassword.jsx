import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from '../components/Logo.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Reset Password — Skill Intelligence';
  }, []);

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col items-center justify-center px-gutter-md py-gutter-2xl gap-gutter-lg">
      <Link to="/" className="flex items-center gap-gutter-sm">
        <LogoMark />
        <span className="font-headline text-title-lg text-midnight-navy">Skill Intelligence</span>
      </Link>

      <div className="w-full max-w-md bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-[0_8px_24px_rgba(20,33,61,0.08)] p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
        {sent ? (
          <div className="flex flex-col items-center text-center gap-gutter-md">
            <div className="w-14 h-14 rounded-full bg-success-container text-success-green flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">mark_email_read</span>
            </div>
            <h1 className="font-headline text-headline-sm text-midnight-navy">Check your inbox</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              If an account exists for <span className="font-semibold text-midnight-navy">{email}</span>, a password reset link has been sent. The link expires in 30 minutes.
            </p>
            <button type="button" onClick={() => setSent(false)} className="font-label text-label-md text-light-primary hover:underline">
              Use a different email
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-md text-midnight-navy">Reset your password</h1>
              <p className="font-body text-body-sm text-light-on-surface-variant">Enter your official email address and we will send you a reset link.</p>
            </div>
            <form
              className="flex flex-col gap-gutter-md"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-midnight-navy">Official Email Address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@department.gov.in"
                  className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary"
                />
              </label>
              <button type="submit" className="w-full py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors shadow-sm">
                Send Reset Link
              </button>
            </form>
          </>
        )}
        <Link to="/signin" className="inline-flex items-center justify-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-primary">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
