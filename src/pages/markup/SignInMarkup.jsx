export default function SignInMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] grid grid-cols-1 lg:grid-cols-12 overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Left Brand Panel (Hidden on mobile, visible on desktop) */}
    <aside className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-midnight-navy via-midnight-navy to-royal-indigo text-on-midnight-navy p-gutter-2xl flex-col justify-between">
      <a href="/" className="flex items-center gap-gutter-sm">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#233357"></rect>
          <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
          <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
          <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
          <circle cx="25.5" cy="7.5" r="2" fill="#16A34A"></circle>
        </svg>
        <span className="font-headline text-title-lg text-on-midnight-navy">Skill Intelligence</span>
      </a>

      <div className="flex flex-col gap-gutter-lg max-w-md">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface-container text-on-midnight-navy font-label text-label-md w-fit">
          Official Statistical System
        </span>
        <h2 className="font-display text-headline-lg text-on-midnight-navy text-balance">
          Discover Your Skills. Identify Your Gaps. Shape Your Growth.
        </h2>
        <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
          Sign in to access your competency assessments, personalized learning recommendations, and progress workspace.
        </p>
        <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
          <div className="flex items-center gap-gutter-sm font-body text-body-sm text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">check_circle</span>
            <span>Single sign-on with Google Workspace or official email</span>
          </div>
          <div className="flex items-center gap-gutter-sm font-body text-body-sm text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">check_circle</span>
            <span>Role-based access for Learners and Trainers</span>
          </div>
        </div>
      </div>

      <p className="font-body text-body-sm text-dark-on-surface-variant">
        Smarter assessments. Meaningful learning. Measurable growth.
      </p>
    </aside>

    {/* Right Auth Card Area */}
    <main className="lg:col-span-7 flex flex-col justify-center items-center p-gutter-md sm:p-gutter-xl">
      <div className="w-full max-w-md flex flex-col gap-gutter-lg">

        {/* Mobile Brand Header */}
        <a href="/" className="flex lg:hidden items-center justify-center gap-gutter-sm">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="10" fill="#14213D"></rect>
            <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
            <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
            <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
          </svg>
          <span className="font-headline text-title-lg text-midnight-navy">Skill Intelligence</span>
        </a>

        <div className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-lg p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant" role="tablist" aria-label="Authentication mode">
            <button type="button" role="tab" aria-selected="true" id="tab-signin" className="auth-tab py-2 rounded font-label text-label-lg bg-light-surface-container-lowest text-midnight-navy shadow-sm transition-colors">Sign In</button>
            <button type="button" role="tab" aria-selected="false" id="tab-signup" className="auth-tab py-2 rounded font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors">Create Account</button>
          </div>

          <div className="flex flex-col gap-1">
            <h1 id="auth-heading" className="font-headline text-headline-md text-midnight-navy">Welcome back</h1>
            <p id="auth-subheading" className="font-body text-body-sm text-light-on-surface-variant">Sign in with your Google account or official credentials.</p>
          </div>

          {/* Continue with Google Button */}
          <button id="google-login-btn" type="button" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-soft-lavender hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"></path>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"></path>
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"></path>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"></path>
            </svg>
            <span id="google-btn-text">Continue with Google</span>
          </button>

          {/* Status Feedback Banner (Hidden initially) */}
          <div id="google-auth-status" className="hidden p-gutter-sm rounded-lg bg-success-container text-on-success-container font-body text-body-sm flex items-center gap-2" role="status">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
            <span>Google Sign-In verified for <strong>ananya.sharma@stat.gov.in</strong>. Redirecting to workspace...</span>
          </div>

          {/* Divider */}
          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-light-outline-variant"></div>
            <span className="shrink mx-3 font-label text-label-sm uppercase text-light-on-surface-variant">or with email</span>
            <div className="flex-grow border-t border-light-outline-variant"></div>
          </div>

          {/* Email + Password Form */}
          <form id="auth-form" className="flex flex-col gap-gutter-md">
            <div id="role-field" className="hidden flex-col gap-1.5">
              <label htmlFor="auth-role" className="font-label text-label-md text-midnight-navy">Account Role</label>
              <select id="auth-role" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary">
                <option value="learner">Learner (Statistical Officer / Analyst)</option>
                <option value="trainer">Administrator / Trainer</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="auth-email" className="font-label text-label-md text-midnight-navy">Official Email Address</label>
              <input id="auth-email" type="email" placeholder="name@department.gov.in" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary" />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="auth-password" className="font-label text-label-md text-midnight-navy">Password</label>
                <a href="/forgot-password" className="font-label text-label-sm text-light-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <input id="auth-password" type="password" placeholder="Enter your password" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface pr-10 focus:border-light-primary focus:ring-light-primary" />
                <button id="toggle-password" type="button" aria-label="Show password" className="absolute inset-y-0 right-0 px-3 flex items-center text-light-on-surface-variant hover:text-midnight-navy">
                  <span id="password-eye" className="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
                </button>
              </div>
            </div>

            <button id="submit-auth-btn" type="submit" className="w-full py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors shadow-sm">
              Sign In to Workspace
            </button>
          </form>
        </div>

        <p className="font-body text-body-sm text-light-on-surface-variant text-center">
          Protected authentication for India's Official Statistical System learning portal.
        </p>
      </div>
    </main>
  </div>
    </div>
  );
}
