export default function AssessmentMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] flex flex-col overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Learner Portal Top App Bar */}
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex items-center justify-between h-16 gap-gutter-md">
          <div className="flex items-center gap-gutter-sm shrink-0">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
              <rect width="36" height="36" rx="10" fill="#14213D"></rect>
              <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
              <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
              <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
              <circle cx="25.5" cy="7.5" r="2" fill="#16A34A"></circle>
            </svg>
            <span className="font-headline text-title-md sm:text-title-lg text-midnight-navy">Skill Intelligence</span>
          </div>

          <nav aria-label="Learner Workspace Navigation" className="hidden lg:flex items-center gap-gutter-xs">
            <a href="/dashboard" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Overview</a>
            <a href="/assessment" aria-current="page" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2 rounded">Competency Assessment</a>
            <a href="/skill-gap" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Skill Gap & Learning</a>
            <a href="/skill-gap#recommendations" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Sample Catalogue</a>
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <div className="hidden sm:flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant">
              <div className="w-7 h-7 rounded-full bg-midnight-navy text-on-midnight-navy flex items-center justify-center font-label text-label-sm">AS</div>
              <div className="leading-tight">
                <p className="font-label text-label-md text-light-on-surface">Ananya Sharma</p>
                <p className="font-body text-label-sm text-light-on-surface-variant">Senior Statistical Officer</p>
              </div>
            </div>
            <button id="assess-menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="assess-mobile-nav" className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender">
              <span id="assess-menu-icon" className="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        <div id="assess-mobile-nav" className="hidden lg:hidden pb-gutter-md border-t border-light-outline-variant pt-gutter-sm">
          <nav aria-label="Mobile Workspace Navigation" className="flex flex-col gap-gutter-xs">
            <a href="/dashboard" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Overview</a>
            <a href="/assessment" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2.5 rounded">Competency Assessment</a>
            <a href="/skill-gap" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Skill Gap & Learning</a>
            <a href="/skill-gap#recommendations" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Sample Catalogue</a>
          </nav>
        </div>
      </div>
    </header>

    <main id="assessment" className="flex-1 py-gutter-xl">
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg">

        {/* Assessment Header & Progress */}
        <section className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <span className="font-label text-label-md uppercase text-light-primary">Structured Competency Evaluation</span>
              <h1 className="font-headline text-headline-md text-midnight-navy mt-0.5">Statistical Methods & Survey Sampling</h1>
            </div>
            <span className="font-mono text-mono-md px-3 py-1 rounded-full bg-soft-lavender text-on-soft-lavender tabular-nums">Question <span id="q-num">1</span> of 3</span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
            <div id="assess-progress-bar" className="h-full bg-light-primary rounded-full transition-all" style={{"width": "33%"}}></div>
          </div>
        </section>

        {/* Active Question Card */}
        <section className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md px-3 py-1 rounded-full bg-light-surface-container-low text-light-on-surface">Domain: Survey Sampling</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">Single Choice</span>
          </div>

          <h2 id="assess-question-text" className="font-title text-title-lg text-midnight-navy">
            Which sampling approach ensures every subgroup within a heterogeneous population is represented proportionally before stage-two household selection?
          </h2>

          <div id="assess-options" className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="Answer choices">
            <button type="button" data-idx="0" className="assess-option text-left p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:bg-soft-lavender/60 hover:border-light-primary transition-colors flex items-center gap-gutter-sm">
              <span className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center font-label text-label-md shrink-0">A</span>
              <span className="font-body text-body-md text-light-on-surface">Simple random sampling without replacement</span>
            </button>
            <button type="button" data-idx="1" className="assess-option text-left p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:bg-soft-lavender/60 hover:border-light-primary transition-colors flex items-center gap-gutter-sm">
              <span className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center font-label text-label-md shrink-0">B</span>
              <span className="font-body text-body-md text-light-on-surface">Stratified random sampling with proportional allocation</span>
            </button>
            <button type="button" data-idx="2" className="assess-option text-left p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:bg-soft-lavender/60 hover:border-light-primary transition-colors flex items-center gap-gutter-sm">
              <span className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center font-label text-label-md shrink-0">C</span>
              <span className="font-body text-body-md text-light-on-surface">Convenience sampling across urban wards</span>
            </button>
            <button type="button" data-idx="3" className="assess-option text-left p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:bg-soft-lavender/60 hover:border-light-primary transition-colors flex items-center gap-gutter-sm">
              <span className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center font-label text-label-md shrink-0">D</span>
              <span className="font-body text-body-md text-light-on-surface">Systematic circular sampling without frames</span>
            </button>
          </div>

          <div id="assess-feedback" className="hidden p-gutter-md rounded-xl bg-success-container text-on-success-container font-body text-body-sm">
            Answer recorded. Proceed to the next question or finish to update your Skill Gap Analysis.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            <button id="prev-q-btn" type="button" className="px-gutter-md py-2.5 rounded border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low disabled:bg-light-surface-container-low disabled:text-light-on-surface disabled:cursor-not-allowed" disabled>Previous</button>
            <button id="next-q-btn" type="button" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors">
              <span id="next-q-label">Next Question</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </section>

      </div>
    </main>
  </div>
    </div>
  );
}
