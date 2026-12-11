import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LoginSchema, RegisterSchema } from '@skill-intelligence/validation';
import { ApiClientError } from '@skill-intelligence/shared';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { LogoMark } from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ initialMode = 'login' }: { initialMode?: 'login' | 'register' }) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('');
  const [jobRole, setJobRole] = useState('Statistical Officer');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const { login, loginWithGoogle, register, user, health } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.title = mode === 'login' ? 'Sign In — Skill Intelligence' : 'Create Account — Skill Intelligence';
  }, [mode]);

  useEffect(() => {
    if (user) {
      const target = user.role === 'ADMIN' || user.role === 'TRAINER' ? '/admin/dashboard' : '/app/dashboard';
      navigate(target, { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    if (mode === 'login') {
      const parsed = LoginSchema.safeParse({ email, password });
      if (!parsed.success) {
        const errs: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const key = String(issue.path[0] || 'form');
          if (!errs[key]) errs[key] = issue.message;
        }
        setFieldErrors(errs);
        return;
      }
      setSubmitting(true);
      try {
        const loggedIn = await login(parsed.data);
        const from = (location.state as { from?: string } | null)?.from;
        if (from) {
          navigate(from, { replace: true });
        } else if (loggedIn.role === 'ADMIN' || loggedIn.role === 'TRAINER') {
          navigate('/admin/dashboard', { replace: true });
        } else {
          navigate('/app/dashboard', { replace: true });
        }
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message);
          setFieldErrors(err.fieldErrors);
        } else {
          setError('Unable to sign in right now.');
        }
      } finally {
        setSubmitting(false);
      }
    } else {
      const parsed = RegisterSchema.safeParse({
        fullName,
        email,
        password,
        department: department || undefined,
        jobRole: jobRole || undefined,
      });
      if (!parsed.success) {
        const errs: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const key = String(issue.path[0] || 'form');
          if (!errs[key]) errs[key] = issue.message;
        }
        setFieldErrors(errs);
        return;
      }
      setSubmitting(true);
      try {
        await register(parsed.data);
        navigate('/app/profile', { replace: true });
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message);
          setFieldErrors(err.fieldErrors);
        } else {
          setError('Unable to create account right now.');
        }
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleGoogleSuccess = async (idToken?: string) => {
    if (!idToken) {
      setError('Google sign-in did not return an identity token. Please try again.');
      return;
    }

    setError(null);
    setGoogleSubmitting(true);
    try {
      const signedIn = await loginWithGoogle(idToken);
      navigate(signedIn.role === 'ADMIN' || signedIn.role === 'TRAINER'
        ? '/admin/dashboard'
        : '/app/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Unable to sign in with Google right now.');
    } finally {
      setGoogleSubmitting(false);
    }
  };

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const googleButtonWidth = Math.min(360, Math.max(220, window.innerWidth - 64));
  const panelId = mode === 'login' ? 'login-panel' : 'register-panel';
  const tabId = mode === 'login' ? 'login-tab' : 'register-tab';
  const inputClass =
    'w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary';

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col items-center justify-center px-gutter-md py-gutter-2xl gap-gutter-lg">
      <Link to="/" className="flex items-center gap-gutter-sm">
        <LogoMark />
        <span className="font-headline text-title-lg text-midnight-navy">Skill Intelligence</span>
      </Link>

      <div className="w-full max-w-md bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-[0_8px_24px_rgba(20,33,61,0.08)] p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
        <div role="tablist" aria-label="Authentication mode" className="grid grid-cols-2 p-1 rounded-xl bg-light-surface-container-low">
          <button
            type="button"
            role="tab"
            id="login-tab"
            aria-controls="login-panel"
            aria-selected={mode === 'login'}
            onClick={() => { setMode('login'); setError(null); setFieldErrors({}); }}
            className={`py-2.5 rounded-lg font-label text-label-lg transition-colors ${
              mode === 'login' ? 'bg-light-surface-container-lowest text-midnight-navy shadow-sm' : 'text-light-on-surface-variant'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            id="register-tab"
            aria-controls="register-panel"
            aria-selected={mode === 'register'}
            onClick={() => { setMode('register'); setError(null); setFieldErrors({}); }}
            className={`py-2.5 rounded-lg font-label text-label-lg transition-colors ${
              mode === 'register' ? 'bg-light-surface-container-lowest text-midnight-navy shadow-sm' : 'text-light-on-surface-variant'
            }`}
          >
            Register
          </button>
        </div>

        <div id={panelId} role="tabpanel" aria-labelledby={tabId} tabIndex={0} className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-md text-midnight-navy">
              {mode === 'login' ? 'Welcome back' : 'Create learner account'}
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {mode === 'login'
                ? 'Sign in with your official email and password to access your workspace.'
                : 'Public registration creates a learner account. Trainer/admin access is provisioned by an administrator.'}
            </p>
          </div>

          {error && (
            <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 font-body text-body-sm">
              {error}
            </div>
          )}

          {mode === 'login' && (
            <div className="flex flex-col items-center gap-gutter-sm">
              {googleClientId ? (
                <>
                  <GoogleOAuthProvider clientId={googleClientId}>
                    <GoogleLogin
                      onSuccess={({ credential }) => handleGoogleSuccess(credential)}
                      onError={() => setError('Google sign-in could not be completed. Please try again.')}
                      text="continue_with"
                      size="large"
                      width={googleButtonWidth}
                    />
                  </GoogleOAuthProvider>
                  {googleSubmitting && <p role="status" className="text-sm text-light-on-surface-variant">Signing in with Google...</p>}
                </>
              ) : (
                <p className="text-sm text-light-on-surface-variant" role="status">
                  Google sign-in is unavailable until a client ID is configured.
                </p>
              )}
              <span className="font-body text-body-sm text-light-on-surface-variant">or use your email and password</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
          {mode === 'register' && (
            <label htmlFor="full-name" className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Full Name</span>
              <input
                id="full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? 'full-name-error' : undefined}
                placeholder="Ananya Sharma"
                className={inputClass}
              />
              {fieldErrors.fullName && <span id="full-name-error" role="alert" className="text-xs text-red-700">{fieldErrors.fullName}</span>}
            </label>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-label text-label-md text-midnight-navy">Official Email</label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              placeholder="name@department.gov.in"
              className={inputClass}
            />
            {fieldErrors.email && <span id="email-error" role="alert" className="text-xs text-red-700">{fieldErrors.email}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="font-label text-label-md text-midnight-navy">Password</label>
              {mode === 'login' && (
                <Link to="/forgot-password" className="font-label text-label-sm text-light-primary hover:underline">
                  Forgot password?
                </Link>
              )}
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'password-error' : undefined}
                placeholder={mode === 'register' ? 'Minimum 8 characters' : 'Enter password'}
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-light-on-surface-variant hover:text-midnight-navy"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
            {fieldErrors.password && <span id="password-error" role="alert" className="text-xs text-red-700">{fieldErrors.password}</span>}
          </div>

          {mode === 'register' && (
            <div className="grid sm:grid-cols-2 gap-gutter-sm">
              <label htmlFor="department" className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-midnight-navy">Department (optional)</span>
                <input
                  id="department"
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="National Sample Survey"
                  className={inputClass}
                />
              </label>
              <label htmlFor="job-role" className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-midnight-navy">Role / Track</span>
                <select id="job-role" value={jobRole} onChange={(e) => setJobRole(e.target.value)} className={inputClass}>
                  <option value="Statistical Officer">Statistical Officer</option>
                  <option value="Junior Statistical Officer">Junior Statistical Officer</option>
                  <option value="Senior Statistical Officer">Senior Statistical Officer</option>
                  <option value="Deputy Director">Deputy Director</option>
                </select>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue disabled:opacity-60 transition-colors shadow-sm"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'login'
                ? 'Sign In to Workspace'
                : 'Create Learner Account'}
          </button>
          </form>
        </div>

        <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-xs text-light-on-surface-variant">
          <span>
            Backend:{' '}
            <strong className={health?.status === 'UP' ? 'text-success-green' : 'text-warning-amber'}>
              {health ? `${health.status} (DB: ${health.database})` : 'Offline / Unreachable'}
            </strong>
          </span>
          <Link to="/" className="font-label text-light-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
