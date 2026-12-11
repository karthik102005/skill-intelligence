export default function QuizStudioMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] flex flex-col overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Admin & Trainer Top App Bar */}
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex items-center justify-between h-16 gap-gutter-md">
          {/* Brand */}
          <a href="/" className="flex items-center gap-gutter-sm shrink-0">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
              <rect width="36" height="36" rx="10" fill="#14213D"></rect>
              <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
              <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
              <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
              <circle cx="25.5" cy="7.5" r="2" fill="#16A34A"></circle>
            </svg>
            <span className="font-headline text-title-md sm:text-title-lg text-midnight-navy" data-design-text-token="title-lg">Skill Intelligence</span>
          </a>

          {/* Trainer Navigation */}
          <nav aria-label="Trainer Workspace Navigation" className="hidden lg:flex items-center gap-gutter-xs">
            <a href="/trainer/frameworks" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Competency Frameworks</a>
            <a href="/trainer/catalogue" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Course Catalogue</a>
            <a href="/trainer/quiz-studio" aria-current="page" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2 rounded">AI Quiz Studio</a>
            <a href="/trainer/activity" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Learner Activity</a>
          </nav>

          {/* Trainer Profile + Mobile Toggle */}
          <div className="flex items-center gap-gutter-sm">
            <div className="hidden sm:flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant">
              <div className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm">RN</div>
              <div className="leading-tight">
                <p className="font-label text-label-md text-light-on-surface">Dr. Rajesh Nair</p>
                <p className="font-body text-label-sm text-light-on-surface-variant">Lead Statistical Trainer</p>
              </div>
            </div>

            <button id="admin-menu-toggle" type="button" aria-label="Toggle trainer navigation" aria-expanded="false" aria-controls="admin-mobile-nav" className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender">
              <span id="admin-menu-icon" className="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div id="admin-mobile-nav" className="hidden lg:hidden pb-gutter-md border-t border-light-outline-variant pt-gutter-sm">
          <nav aria-label="Mobile Trainer Navigation" className="flex flex-col gap-gutter-xs">
            <a href="/trainer/frameworks" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Competency Frameworks</a>
            <a href="/trainer/catalogue" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Course Catalogue</a>
            <a href="/trainer/quiz-studio" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2.5 rounded">AI Quiz Studio</a>
            <a href="/trainer/activity" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Learner Activity</a>
          </nav>
        </div>
      </div>
    </header>

    <main id="quiz-studio" className="flex-1 py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">

        {/* Page Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">Admin & Trainer Workspace</span>
              <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-soft-lavender text-on-soft-lavender">Human-in-the-Loop Review</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance" data-design-text-token="headline-lg">
              AI-Assisted Quiz Generation & Review
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Upload supported training manuals, generate draft multiple-choice questions, and approve verified items before publishing to learners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button id="publish-approved-btn" type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors shadow-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">publish</span>
              <span>Publish Approved (<span id="publish-count-btn" className="tabular-nums">1</span>)</span>
            </button>
          </div>
        </section>

        {/* Governance Notice Banner */}
        <section aria-label="Review Governance Notice" className="bg-soft-lavender/70 border border-light-outline-variant rounded-xl p-gutter-md flex items-start sm:items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">verified_user</span>
          <p className="font-body text-body-sm text-on-soft-lavender">
            <strong>Trainer Review Required:</strong> AI-generated questions are saved as drafts with source citations and are never visible to learners until explicitly approved by a trainer.
          </p>
        </section>

        {/* Main Two-Column Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">

          {/* Left Column: Upload & Generation Controls */}
          <aside className="lg:col-span-4 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-sm text-midnight-navy">Source Material</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Supported formats: PDF, DOCX, TXT</p>
            </div>

            {/* Upload Dropzone */}
            <div className="rounded-xl border-2 border-dashed border-light-outline-variant bg-light-surface p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
              <span className="w-11 h-11 rounded-xl bg-soft-lavender text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">upload_file</span>
              </span>
              <p className="font-title text-title-md text-midnight-navy">Upload Learning Document</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">Drag and drop a manual or select from your workspace</p>
              <button type="button" className="mt-1 px-gutter-md py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-soft-lavender hover:border-light-primary transition-colors">
                Browse Files
              </button>
            </div>

            {/* Active Document Card */}
            <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex items-start gap-gutter-sm">
              <span className="w-9 h-9 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">description</span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-label text-label-md text-midnight-navy truncate">NSS_79th_Round_Sampling_Manual.pdf</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">2.4 MB • 48 pages • Indexed</p>
              </div>
              <span className="font-label text-label-sm px-2 py-0.5 rounded-full bg-success-container text-on-success-container shrink-0">Ready</span>
            </div>

            {/* Generation Parameters */}
            <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="competency-select" className="font-label text-label-md text-midnight-navy">Target Competency</label>
                <select id="competency-select" className="w-full rounded border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-light-primary">
                  <option>Survey Sampling & Design</option>
                  <option>Time Series & Seasonal Adjustment</option>
                  <option>SDMX & Open Data Dissemination</option>
                  <option>Index Number & Price Statistics</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="count-select" className="font-label text-label-md text-midnight-navy">Draft Count</label>
                  <select id="count-select" className="w-full rounded border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-light-primary" defaultValue="5 Questions">
                    <option>3 Questions</option>
                    <option>5 Questions</option>
                    <option>10 Questions</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="level-select" className="font-label text-label-md text-midnight-navy">Difficulty</label>
                  <select id="level-select" className="w-full rounded border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-light-primary" defaultValue="Intermediate">
                    <option>Foundational</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>

              <button id="generate-drafts-btn" type="button" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-midnight-navy text-on-midnight-navy font-label text-label-lg hover:bg-light-primary transition-colors">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
                <span>Generate Draft MCQs</span>
              </button>
            </div>
          </aside>

          {/* Right Column: Generated MCQ Review Queue */}
          <section className="lg:col-span-8 flex flex-col gap-gutter-md">
            {/* Review Queue Summary Bar */}
            <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <h2 className="font-title text-title-lg text-midnight-navy">Review Queue</h2>
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container tabular-nums">
                    <span id="pending-count">2</span> Pending Review
                  </span>
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-success-container text-on-success-container tabular-nums">
                    <span id="approved-count">1</span> Approved
                  </span>
                </div>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant">Showing 3 sample draft items</span>
            </div>

            {/* Question Card 1 (Pending Review) */}
            <article data-status="pending" className="mcq-card bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-mono text-mono-md text-light-primary">Q01</span>
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Survey Sampling & Design</span>
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Intermediate</span>
                </div>
                <span className="status-badge font-label text-label-md px-3 py-1 rounded-full bg-warning-container text-on-warning-container">Pending Review</span>
              </div>

              <p className="question-stem font-title text-title-md text-midnight-navy">
                In a stratified two-stage sampling design, what is the primary purpose of forming sub-strata within large First Stage Units (FSUs)?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  A. Reduce total sample size across states
                </div>
                <div className="p-3 rounded-lg border border-success-green bg-success-container/50 font-body text-body-sm text-on-success-container font-medium">
                  B. Improve homogeneity & reduce variance ✓
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  C. Eliminate household listing operations
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  D. Replace post-stratification multipliers
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">menu_book</span>
                  <span>Source: Section 3.2 — Stratification & Sub-strata Formation, p. 14</span>
                </p>
                <div className="flex items-center gap-gutter-sm">
                  <button type="button" className="edit-mcq-btn px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors">Edit Question</button>
                  <button type="button" className="approve-mcq-btn px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-electric-blue transition-colors">Approve Question</button>
                </div>
              </div>
            </article>

            {/* Question Card 2 (Pending Review) */}
            <article data-status="pending" className="mcq-card bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-mono text-mono-md text-light-primary">Q02</span>
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Survey Sampling & Design</span>
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Intermediate</span>
                </div>
                <span className="status-badge font-label text-label-md px-3 py-1 rounded-full bg-warning-container text-on-warning-container">Pending Review</span>
              </div>

              <p className="question-stem font-title text-title-md text-midnight-navy">
                When calculating household-level multipliers in a self-weighting design, which adjustment accounts for unequal probability of selection at the first stage?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="p-3 rounded-lg border border-success-green bg-success-container/50 font-body text-body-sm text-on-success-container font-medium">
                  A. Inverse of FSU selection probability ✓
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  B. Unweighted arithmetic mean of strata
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  C. Fixed constant across all urban blocks
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  D. Median household size per district
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">menu_book</span>
                  <span>Source: Section 5.1 — Estimation Procedure & Multipliers, p. 29</span>
                </p>
                <div className="flex items-center gap-gutter-sm">
                  <button type="button" className="edit-mcq-btn px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors">Edit Question</button>
                  <button type="button" className="approve-mcq-btn px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-electric-blue transition-colors">Approve Question</button>
                </div>
              </div>
            </article>

            {/* Question Card 3 (Already Approved) */}
            <article data-status="approved" className="mcq-card bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-mono text-mono-md text-light-primary">Q03</span>
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Survey Sampling & Design</span>
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Foundational</span>
                </div>
                <span className="status-badge font-label text-label-md px-3 py-1 rounded-full bg-success-container text-on-success-container">Approved</span>
              </div>

              <p className="question-stem font-title text-title-md text-midnight-navy">
                Which frame is used for selecting urban First Stage Units (FSUs) during the Urban Frame Survey cycle?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  A. Agricultural Census Village List
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  B. Electoral Roll Ward Directory
                </div>
                <div className="p-3 rounded-lg border border-success-green bg-success-container/50 font-body text-body-sm text-on-success-container font-medium">
                  C. UFS Investigator Unit & Block Frame ✓
                </div>
                <div className="p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                  D. Municipal Tax Parcel Registry
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">menu_book</span>
                  <span>Source: Section 2.1 — Sampling Frame Overview, p. 8</span>
                </p>
                <div className="flex items-center gap-gutter-sm">
                  <button type="button" className="edit-mcq-btn px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors">Edit Question</button>
                  <button type="button" className="approve-mcq-btn px-3.5 py-1.5 rounded bg-success-container text-on-success-container font-label text-label-md transition-colors">Approved ✓</button>
                </div>
              </div>
            </article>

          </section>
        </div>

      </div>
    </main>
  </div>
    </div>
  );
}
