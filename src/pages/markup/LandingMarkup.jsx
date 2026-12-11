export default function LandingMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] flex flex-col overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Sticky Navigation Bar */}
    <header className="sticky top-0 z-50 bg-light-surface-container-lowest/95 border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex items-center justify-between h-16 md:h-20 gap-gutter-md">
          {/* Left: Logo + Product Name */}
          <a href="#home" className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
              <rect width="36" height="36" rx="10" fill="#14213D"></rect>
              <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
              <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
              <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
              <circle cx="25.5" cy="7.5" r="2" fill="#16A34A"></circle>
            </svg>
            <span className="font-headline text-title-lg text-midnight-navy tracking-tight" data-design-text-token="title-lg">Skill Intelligence</span>
          </a>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
            <a href="#home" className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change py-2">Home</a>
            <a href="#how-it-works" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change py-2">How It Works</a>
            <a href="#features" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change py-2">Features</a>
            <a href="#learning" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change py-2">Learning</a>
            <a href="#about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change py-2">About</a>
          </nav>

          {/* Right: Actions + Mobile Menu Button */}
          <div className="flex items-center gap-gutter-sm">
            {/* COMPONENT: button-tertiary */}
            <a href="/signin" data-component-id="button-tertiary" data-component-type="button" data-component-variant="tertiary" className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">Sign In</span>
            </a>

            {/* COMPONENT: button-primary */}
            <a href="/signin" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary shadow-sm hover:bg-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.98] transition-colors duration-state-change ease-state-change">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">Get Started</span>
            </a>

            {/* COMPONENT: button-icon */}
            <button id="mobile-menu-toggle" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer" className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
              <span id="mobile-menu-icon" className="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div id="mobile-nav-drawer" className="hidden lg:hidden pb-gutter-md border-t border-light-outline-variant pt-gutter-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
            <a href="#home" className="mobile-nav-link font-label text-label-lg text-light-on-surface hover:bg-soft-lavender px-gutter-md py-3 rounded">Home</a>
            <a href="#how-it-works" className="mobile-nav-link font-label text-label-lg text-light-on-surface hover:bg-soft-lavender px-gutter-md py-3 rounded">How It Works</a>
            <a href="#features" className="mobile-nav-link font-label text-label-lg text-light-on-surface hover:bg-soft-lavender px-gutter-md py-3 rounded">Features</a>
            <a href="#learning" className="mobile-nav-link font-label text-label-lg text-light-on-surface hover:bg-soft-lavender px-gutter-md py-3 rounded">Learning</a>
            <a href="#about" className="mobile-nav-link font-label text-label-lg text-light-on-surface hover:bg-soft-lavender px-gutter-md py-3 rounded">About</a>
            <div className="pt-gutter-sm mt-gutter-xs border-t border-light-outline-variant flex items-center gap-gutter-sm">
              <a href="/signin" className="mobile-nav-link w-full text-center font-label text-label-lg text-light-on-surface border border-light-outline-variant px-gutter-md py-2.5 rounded hover:bg-light-surface-container-low">Sign In</a>
            </div>
          </nav>
        </div>
      </div>
    </header>

    <main className="flex-1">

      {/* 4. Hero Section */}
      <section id="home" className="relative pt-gutter-xl pb-section-sm md:pt-gutter-2xl md:pb-section-lg bg-gradient-to-b from-soft-lavender/60 via-light-surface to-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <span className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-soft-lavender border border-light-outline-variant">
                <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden="true"></span>
                <span className="font-label text-label-md uppercase text-light-primary" data-design-text-token="label-md">AI-POWERED PROFESSIONAL DEVELOPMENT</span>
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-midnight-navy text-balance" data-design-text-token="display-lg">
                Build the Skills. Shape the Future.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface max-w-prose text-pretty" data-design-text-token="body-lg">
                Discover your strengths, identify competency gaps, and follow a personalized learning journey designed to help you grow in India's evolving statistical ecosystem.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="/signin" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary shadow-sm hover:bg-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change">
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">Get Started</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>

                <a href="#dashboard-preview" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change">
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">Explore Platform</span>
                </a>
              </div>

              <p className="font-body text-body-sm text-light-on-surface flex items-center gap-gutter-sm" data-design-text-token="body-sm">
                <span className="material-symbols-outlined text-title-md text-on-success-container" aria-hidden="true">verified</span>
                <span>Smarter assessments. Meaningful learning. Measurable growth.</span>
              </p>
            </div>

            {/* Right Column: Layered Learner Dashboard UI Mockup */}
            <div className="lg:col-span-6 relative">
              {/* Main Floating Learner Dashboard Card */}
              <div className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-xl p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
                {/* Card Top Bar */}
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                  <div className="flex items-center gap-gutter-sm">
                    <div className="w-9 h-9 rounded-full bg-soft-lavender flex items-center justify-center text-light-primary">
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">person</span>
                    </div>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">Learner Competency Overview</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-balance">Official Statistical Cadre • Track B</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-green" aria-hidden="true"></span>
                    Active Path
                  </span>
                </div>

                {/* Score + Chart Row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-stretch">
                  {/* Overall Competency Score */}
                  <div className="sm:col-span-5 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">Overall Competency Score</span>
                    <div className="flex items-baseline gap-gutter-xs">
                      <span className="font-display text-headline-lg text-midnight-navy tabular-nums">78</span>
                      <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">/ 100</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div className="h-full bg-light-primary rounded-full" style={{"width": "78%"}}></div>
                    </div>
                    <span className="font-body text-body-sm text-on-success-container font-medium">Target benchmark: 85</span>
                  </div>

                  {/* Learning Progress Chart */}
                  <div className="sm:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface-variant">Learning Progress</span>
                      <span className="font-mono text-mono-md text-on-success-container tabular-nums">+24%</span>
                    </div>
                    <svg viewBox="0 0 240 68" className="w-full h-16" role="img" aria-label="Monthly learning progress upward trend">
                      <defs>
                        <linearGradient id="heroChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.22"></stop>
                          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0"></stop>
                        </linearGradient>
                      </defs>
                      <path d="M0 54 L40 48 L80 42 L120 35 L160 28 L200 18 L240 10 L240 68 L0 68 Z" fill="url(#heroChartGrad)"></path>
                      <path d="M0 54 L40 48 L80 42 L120 35 L160 28 L200 18 L240 10" fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      <circle cx="240" cy="10" r="3.5" fill="#16A34A"></circle>
                    </svg>
                    <div className="flex justify-between font-label text-label-sm text-light-on-surface-variant">
                      <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                  </div>
                </div>

                {/* Skill Progress & Gap Visualization */}
                <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">Competency Gap Snapshot</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">Current vs. Target</span>
                  </div>
                  <div className="flex flex-col gap-gutter-sm">
                    <div>
                      <div className="flex justify-between font-body text-body-sm mb-1">
                        <span className="text-light-on-surface">Survey Sampling & Design</span>
                        <span className="font-mono text-light-primary tabular-nums">84% / 85%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                        <div className="h-full bg-success-green rounded-full" style={{"width": "84%"}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-body text-body-sm mb-1">
                        <span className="text-light-on-surface">Time Series & Seasonal Adjustment</span>
                        <span className="font-mono text-warning-amber tabular-nums">58% / 80%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                        <div className="h-full bg-light-primary rounded-full" style={{"width": "58%"}}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommended Learning Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="p-gutter-sm rounded-lg bg-soft-lavender/70 border border-light-outline-variant flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">menu_book</span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-midnight-navy">Applied Time Series Methods</p>
                      <p className="font-body text-body-sm text-on-soft-lavender">Closes 22% skill gap • 4h 30m</p>
                    </div>
                  </div>
                  <div className="p-gutter-sm rounded-lg bg-light-surface border border-light-outline-variant flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-title-lg text-electric-blue shrink-0" aria-hidden="true">fact_check</span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-midnight-navy">Metadata & SDMX Standards</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">Recommended • 2h 45m</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smaller Floating Insight Cards (Stacked cleanly below on mobile, floating neatly on desktop edges) */}
              <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm lg:mt-0 lg:block">
                {/* Floating Card 1 */}
                <div className="lg:absolute lg:-top-5 lg:-right-4 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-md px-3.5 py-2.5 flex items-center gap-gutter-sm">
                  <span className="w-8 h-8 rounded-lg bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">analytics</span>
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">Competency Gap Identified</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Time Series • Priority</p>
                  </div>
                </div>

                {/* Floating Card 2 */}
                <div className="lg:absolute lg:-bottom-5 lg:left-6 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-md px-3.5 py-2.5 flex items-center gap-gutter-sm">
                  <span className="w-8 h-8 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_stories</span>
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">3 Personalized Courses</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Matched to your role</p>
                  </div>
                </div>

                {/* Floating Card 3 */}
                <div className="lg:absolute lg:top-1/2 lg:-left-6 lg:-translate-y-1/2 bg-midnight-navy text-on-midnight-navy rounded-xl shadow-lg px-3.5 py-2.5 flex items-center gap-gutter-sm">
                  <span className="w-8 h-8 rounded-lg bg-success-green text-on-success-green flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">trending_up</span>
                  </span>
                  <div>
                    <p className="font-label text-label-md text-on-midnight-navy tabular-nums">Learning Progress +24%</p>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">Quarter over quarter</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trust & Platform Highlights Strip */}
      <section aria-label="Platform Capabilities" className="border-y border-light-outline-variant bg-light-surface-container-lowest py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">psychology</span>
              </span>
              <span className="font-title text-title-md text-light-on-surface">AI-assisted skill intelligence</span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">route</span>
              </span>
              <span className="font-title text-title-md text-light-on-surface">Personalized learning pathways</span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">assignment_turned_in</span>
              </span>
              <span className="font-title text-title-md text-light-on-surface">Competency-based assessment</span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">monitoring</span>
              </span>
              <span className="font-title text-title-md text-light-on-surface">Continuous progress tracking</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Problem and Solution Section */}
      <section className="reveal-section py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance" data-design-text-token="headline-lg">
              Learning should be personal. Growth should be measurable.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Traditional training catalogues often leave officers guessing what to study next. Skill Intelligence replaces one-size-fits-all courses with structured clarity.
            </p>
          </div>

          {/* Challenges Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md mb-gutter-xl">
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 mt-0.5" aria-hidden="true">help_outline</span>
              <p className="font-body text-body-md text-light-on-surface">Employees may not know which competencies they need to improve.</p>
            </div>
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 mt-0.5" aria-hidden="true">layers_clear</span>
              <p className="font-body text-body-md text-light-on-surface">Generic learning recommendations may not match individual job requirements.</p>
            </div>
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 mt-0.5" aria-hidden="true">trending_flat</span>
              <p className="font-body text-body-md text-light-on-surface">Training progress does not always demonstrate competency improvement.</p>
            </div>
          </div>

          {/* Visually Connected Solution Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-gutter-md items-stretch">
            {/* Card 1 */}
            <article className="lg:col-span-3 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-xl bg-soft-lavender text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">radar</span>
              </div>
              <h3 className="font-headline text-headline-sm text-midnight-navy">Discover Your Skills</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Assess current competencies and understand your proficiency.</p>
            </article>

            {/* Connector 1 */}
            <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-light-primary" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-md">arrow_forward</span>
            </div>

            {/* Card 2 */}
            <article className="lg:col-span-3 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-xl bg-soft-lavender text-electric-blue flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">troubleshoot</span>
              </div>
              <h3 className="font-headline text-headline-sm text-midnight-navy">Identify Your Gaps</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Compare current skills with target competencies and discover areas for improvement.</p>
            </article>

            {/* Connector 2 */}
            <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-light-primary" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-md">arrow_forward</span>
            </div>

            {/* Card 3 */}
            <article className="lg:col-span-3 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-xl bg-success-container text-on-success-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">school</span>
              </div>
              <h3 className="font-headline text-headline-sm text-midnight-navy">Learn with Purpose</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Receive relevant course recommendations and track your progress.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 7. How It Works Section */}
      <section id="how-it-works" className="reveal-section py-section-sm md:py-section-lg bg-light-surface-container-lowest border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy mb-gutter-sm" data-design-text-token="headline-lg">
              Four clear steps from assessment to mastery
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              A structured workflow built for busy statistical officers and public-sector teams.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {/* Connecting horizontal line on desktop */}
            <div className="hidden lg:block absolute top-8 left-12 right-12 h-0.5 bg-light-outline-variant" aria-hidden="true"></div>

            {/* Step 01 */}
            <div className="relative bg-light-surface rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-xl bg-midnight-navy text-on-midnight-navy flex items-center justify-center relative z-10">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">badge</span>
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">STEP 01</span>
              </div>
              <h3 className="font-title text-title-lg text-midnight-navy">Create Your Profile</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Add your professional details, role, department, and existing skills.</p>
            </div>

            {/* Step 02 */}
            <div className="relative bg-light-surface rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-xl bg-light-primary text-light-on-primary flex items-center justify-center relative z-10">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">quiz</span>
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">STEP 02</span>
              </div>
              <h3 className="font-title text-title-lg text-midnight-navy">Assess Your Competencies</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Complete structured assessments to understand your current proficiency.</p>
            </div>

            {/* Step 03 */}
            <div className="relative bg-light-surface rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-xl bg-electric-blue text-on-electric-blue flex items-center justify-center relative z-10">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">explore</span>
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">STEP 03</span>
              </div>
              <h3 className="font-title text-title-lg text-midnight-navy">Discover Your Learning Path</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Receive explainable recommendations based on your competency gaps.</p>
            </div>

            {/* Step 04 */}
            <div className="relative bg-light-surface rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-xl bg-success-green text-on-success-green flex items-center justify-center relative z-10">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">workspace_premium</span>
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">STEP 04</span>
              </div>
              <h3 className="font-title text-title-lg text-midnight-navy">Learn and Improve</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Complete learning activities, take quizzes, and monitor your development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Feature Showcase Section (4 Alternating Features) */}
      <section id="features" className="py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-section-sm md:gap-section-lg">

          {/* Feature 1: Intelligent Competency Assessment */}
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-light-primary">Intelligent Competency Assessment</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">Know where you stand.</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Understand your current competency levels through structured assessments and clear proficiency indicators.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <span className="material-symbols-outlined text-title-md text-success-green" aria-hidden="true">check_circle</span>
                  <span>Role-calibrated domain evaluations</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <span className="material-symbols-outlined text-title-md text-success-green" aria-hidden="true">check_circle</span>
                  <span>Clear proficiency bands from Foundational to Expert</span>
                </li>
              </ul>
            </div>

            {/* Feature 1 UI Mockup */}
            <div className="lg:col-span-7 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h3 className="font-title text-title-lg text-midnight-navy">Competency Assessment Breakdown</h3>
                <span className="font-label text-label-md px-3 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Completed • 18 mins</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant">
                  <p className="font-label text-label-md text-light-on-surface-variant">Statistical Methods</p>
                  <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">84%</p>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high mt-2 overflow-hidden">
                    <div className="h-full bg-success-green rounded-full" style={{"width": "84%"}}></div>
                  </div>
                  <p className="font-body text-body-sm text-success-green mt-2">Proficient</p>
                </div>
                <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant">
                  <p className="font-label text-label-md text-light-on-surface-variant">Data Governance</p>
                  <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">72%</p>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high mt-2 overflow-hidden">
                    <div className="h-full bg-light-primary rounded-full" style={{"width": "72%"}}></div>
                  </div>
                  <p className="font-body text-body-sm text-light-primary mt-2">Developing</p>
                </div>
                <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant">
                  <p className="font-label text-label-md text-light-on-surface-variant">Survey Operations</p>
                  <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">91%</p>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high mt-2 overflow-hidden">
                    <div className="h-full bg-success-green rounded-full" style={{"width": "91%"}}></div>
                  </div>
                  <p className="font-body text-body-sm text-success-green mt-2">Advanced</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Personalized Skill Gap Analysis */}
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Feature 2 UI Mockup (Left on desktop) */}
            <div className="lg:col-span-7 order-2 lg:order-1 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <h3 className="font-title text-title-lg text-midnight-navy">Skill Gap Comparison</h3>
                <div className="flex items-center gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
                  <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-light-primary"></span>Current</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-midnight-navy/30"></span>Target</span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {/* Row 1 */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title text-title-md text-light-on-surface">Index Number & Price Statistics</span>
                    <span className="font-label text-label-md px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container tabular-nums">+18% Gap to Target</span>
                  </div>
                  <div className="relative w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-midnight-navy/25 rounded-full" style={{"width": "80%"}}></div>
                    <div className="absolute inset-y-0 left-0 bg-light-primary rounded-full" style={{"width": "62%"}}></div>
                  </div>
                  <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    <span>Current: 62%</span>
                    <span>Target: 80%</span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title text-title-md text-light-on-surface">SDMX & Open Data Dissemination</span>
                    <span className="font-label text-label-md px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container tabular-nums">+22% Gap to Target</span>
                  </div>
                  <div className="relative w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-midnight-navy/25 rounded-full" style={{"width": "85%"}}></div>
                    <div className="absolute inset-y-0 left-0 bg-electric-blue rounded-full" style={{"width": "63%"}}></div>
                  </div>
                  <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    <span>Current: 63%</span>
                    <span>Target: 85%</span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title text-title-md text-light-on-surface">Household Survey Sampling</span>
                    <span className="font-label text-label-md px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container tabular-nums">On Target</span>
                  </div>
                  <div className="relative w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-midnight-navy/25 rounded-full" style={{"width": "85%"}}></div>
                    <div className="absolute inset-y-0 left-0 bg-success-green rounded-full" style={{"width": "88%"}}></div>
                  </div>
                  <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    <span>Current: 88%</span>
                    <span>Target: 85%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-electric-blue">Personalized Skill Gap Analysis</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">See the skills that move you forward.</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Compare current and target proficiency levels to identify exactly where improvement is needed.
              </p>
            </div>
          </div>

          {/* Feature 3: Personalized Learning Recommendations */}
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-light-primary">Personalized Learning Recommendations</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">Your next learning step, made clear.</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Discover relevant learning opportunities selected according to your competency gaps and learning needs.
              </p>
            </div>

            {/* Feature 3 UI Mockup */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <article className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Intermediate</span>
                    <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">4h 30m</span>
                  </div>
                  <h3 className="font-title text-title-lg text-midnight-navy">Consumer Price Index & Weighting</h3>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant">Index Theory</span>
                    <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant">Price Stats</span>
                  </div>
                </div>
                <div className="p-gutter-sm rounded-lg bg-soft-lavender/60 border border-light-outline-variant">
                  <p className="font-body text-body-sm text-midnight-navy">
                    <strong>Why recommended:</strong> Bridges your +18% gap in Index Number & Price Statistics.
                  </p>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Foundational</span>
                    <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">3h 15m</span>
                  </div>
                  <h3 className="font-title text-title-lg text-midnight-navy">SDMX Metadata & Data Exchange</h3>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant">SDMX</span>
                    <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant">Dissemination</span>
                  </div>
                </div>
                <div className="p-gutter-sm rounded-lg bg-soft-lavender/60 border border-light-outline-variant">
                  <p className="font-body text-body-sm text-midnight-navy">
                    <strong>Why recommended:</strong> Matches your target role benchmark for open data publishing.
                  </p>
                </div>
              </article>
            </div>
          </div>

          {/* Feature 4: AI-Assisted Quiz Generation */}
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Feature 4 UI Mockup */}
            <div className="lg:col-span-7 order-2 lg:order-1 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-lg p-gutter-lg flex flex-col gap-gutter-md">
              {/* Upload Panel */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-10 h-10 rounded-lg bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">description</span>
                  </span>
                  <div>
                    <p className="font-title text-title-md text-midnight-navy">NSS_79th_Round_Sampling_Manual.pdf</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Source material uploaded • 5 draft MCQs generated</p>
                  </div>
                </div>
                <span className="font-label text-label-md px-3 py-1 rounded-full bg-warning-container text-on-warning-container">Draft for Review</span>
              </div>

              {/* Generated MCQ Preview */}
              <div className="p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-gutter-sm">
                <p className="font-label text-label-md text-light-primary">Generated Question 01 of 05</p>
                <p className="font-title text-title-md text-midnight-navy">
                  In a stratified two-stage sampling design, what is the primary purpose of forming sub-strata within large First Stage Units (FSUs)?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs pt-gutter-xs">
                  <div className="p-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                    A. Reduce total sample size
                  </div>
                  <div className="p-2.5 rounded-lg border border-success-green bg-success-container/50 font-body text-body-sm text-on-success-container font-medium">
                    B. Improve homogeneity & reduce variance ✓
                  </div>
                  <div className="p-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                    C. Eliminate listing operations
                  </div>
                  <div className="p-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface">
                    D. Replace household weights
                  </div>
                </div>
              </div>

              {/* Trainer Approval Interface */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">verified_user</span>
                  <span>Trainer review required before publishing to learners</span>
                </p>
                <div className="flex items-center gap-gutter-sm">
                  <button type="button" className="px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low">Edit Draft</button>
                  <button id="approve-mcq-btn" type="button" className="px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-electric-blue transition-colors">Approve & Publish</button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-light-primary">AI-Assisted Quiz Generation</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">Turn learning materials into knowledge checks.</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Upload supported learning documents and generate draft multiple-choice questions for review and approval. Every AI-generated question is reviewed by subject-matter trainers before publishing.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 9. Full-Width Dashboard Preview Section */}
      <section id="dashboard-preview" className="reveal-section py-section-sm md:py-section-lg bg-midnight-navy text-on-midnight-navy">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-3xl mx-auto text-center mb-gutter-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-midnight-navy text-balance" data-design-text-token="headline-lg">
              Everything you need to grow, in one place.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              A unified workspace where statistical officers track competency benchmarks, review recommendations, and complete assessments.
            </p>
          </div>

          {/* Functional Application Dashboard Mockup */}
          <div className="bg-light-surface rounded-2xl border border-dark-outline-variant shadow-2xl overflow-hidden text-light-on-surface">
            {/* App Window Header */}
            <div className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md sm:px-gutter-lg py-3 flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-title text-title-md text-midnight-navy">Skill Intelligence Workspace</span>
                <span className="hidden sm:inline-block font-label text-label-sm px-2.5 py-0.5 rounded-full bg-soft-lavender text-on-soft-lavender">Learner Portal</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">Welcome back, Ananya Sharma</span>
                <div className="w-8 h-8 rounded-full bg-midnight-navy text-on-midnight-navy flex items-center justify-center font-label text-label-md">AS</div>
              </div>
            </div>

            {/* Dashboard Body */}
            <div className="p-gutter-md sm:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
              {/* Left/Main Area */}
              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                {/* Top Summary Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md">
                    <p className="font-label text-label-md text-light-on-surface-variant">Overall Competency Score</p>
                    <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">78 / 100</p>
                    <p className="font-body text-body-sm text-success-green mt-1">+6 pts since last assessment</p>
                  </div>
                  <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md">
                    <p className="font-label text-label-md text-light-on-surface-variant">Skill Development Summary</p>
                    <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">4 of 6</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Core competencies on target</p>
                  </div>
                  <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md">
                    <p className="font-label text-label-md text-light-on-surface-variant">Recommended Courses</p>
                    <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">3 Active</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Matched to priority gaps</p>
                  </div>
                </div>

                {/* Competency Category Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-midnight-navy">Statistical Methodology</span>
                      <span className="font-mono text-mono-md text-success-green tabular-nums">84%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div className="h-full bg-success-green rounded-full" style={{"width": "84%"}}></div>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Sampling design, estimation, and survey weighting</p>
                  </div>
                  <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-midnight-navy">Official Data Dissemination</span>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">63%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div className="h-full bg-light-primary rounded-full" style={{"width": "63%"}}></div>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">SDMX metadata standards & open data workflows</p>
                  </div>
                </div>

                {/* Learning Progress Chart */}
                <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md">
                  <div className="flex items-center justify-between mb-gutter-sm">
                    <h3 className="font-title text-title-md text-midnight-navy text-balance">Learning Progress Over Time</h3>
                    <span className="font-label text-label-md text-light-on-surface-variant">Last 6 Months</span>
                  </div>
                  <svg viewBox="0 0 480 100" className="w-full h-24" role="img" aria-label="6-month competency score progression">
                    <line x1="0" y1="25" x2="480" y2="25" stroke="#E2E8F0" strokeDasharray="4 4"></line>
                    <line x1="0" y1="55" x2="480" y2="55" stroke="#E2E8F0" strokeDasharray="4 4"></line>
                    <line x1="0" y1="85" x2="480" y2="85" stroke="#E2E8F0" strokeDasharray="4 4"></line>
                    <path d="M20 80 L110 72 L200 60 L290 52 L380 34 L460 20" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                    <circle cx="20" cy="80" r="4" fill="#2563EB"></circle>
                    <circle cx="110" cy="72" r="4" fill="#2563EB"></circle>
                    <circle cx="200" cy="60" r="4" fill="#2563EB"></circle>
                    <circle cx="290" cy="52" r="4" fill="#2563EB"></circle>
                    <circle cx="380" cy="34" r="4" fill="#2563EB"></circle>
                    <circle cx="460" cy="20" r="5" fill="#16A34A"></circle>
                  </svg>
                </div>
              </div>

              {/* Right Sidebar Inside Dashboard */}
              <div className="lg:col-span-4 flex flex-col gap-gutter-md">
                {/* Recent Assessment Activity */}
                <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-md text-midnight-navy">Recent Assessment Activity</h3>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between py-2 border-b border-light-outline-variant">
                      <div>
                        <p className="font-body text-body-sm font-medium text-light-on-surface">Survey Sampling Quiz</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">Completed 2 days ago</p>
                      </div>
                      <span className="font-mono text-mono-md text-success-green tabular-nums">88%</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div>
                        <p className="font-body text-body-sm font-medium text-light-on-surface">Price Index Diagnostics</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">Completed last week</p>
                      </div>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">62%</span>
                    </div>
                  </div>
                </div>

                {/* Upcoming Learning Tasks */}
                <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-md text-midnight-navy">Upcoming Learning Tasks</h3>
                  <ul className="flex flex-col gap-gutter-sm">
                    <li className="flex items-start gap-gutter-sm p-2 rounded-lg bg-light-surface">
                      <span className="material-symbols-outlined text-title-md text-light-primary mt-0.5" aria-hidden="true">play_circle</span>
                      <div>
                        <p className="font-body text-body-sm font-medium text-light-on-surface">Module 2: Seasonal Adjustment</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">45 mins remaining</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-gutter-sm p-2 rounded-lg bg-light-surface">
                      <span className="material-symbols-outlined text-title-md text-electric-blue mt-0.5" aria-hidden="true">assignment</span>
                      <div>
                        <p className="font-body text-body-sm font-medium text-light-on-surface">SDMX Knowledge Check</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">10 approved questions</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Learning Ecosystem Section */}
      <section id="learning" className="reveal-section py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-3xl mx-auto text-center mb-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance" data-design-text-token="headline-lg">
              Learning connected to your professional journey.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Skill Intelligence is architected with integration readiness for the iGOT Karmayogi learning ecosystem alongside curated statistical training resources—so competency insights connect naturally to structured learning catalogues.
            </p>
          </div>

          {/* Ecosystem Flow Diagram */}
          <div className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md items-center">
              <div className="p-gutter-md rounded-xl bg-soft-lavender/70 border border-light-outline-variant text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">account_circle</span>
                <span className="font-title text-title-md text-midnight-navy">Learner Profile</span>
              </div>
              <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">fact_check</span>
                <span className="font-title text-title-md text-midnight-navy">Competency Assessment</span>
              </div>
              <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-electric-blue" aria-hidden="true">analytics</span>
                <span className="font-title text-title-md text-midnight-navy">Skill Gap Analysis</span>
              </div>
              <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">recommend</span>
                <span className="font-title text-title-md text-midnight-navy">Learning Recommendations</span>
              </div>
              <div className="p-gutter-md rounded-xl bg-success-container/60 border border-success-green/40 text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-on-success-container" aria-hidden="true">trending_up</span>
                <span className="font-title text-title-md text-midnight-navy">Progress Tracking</span>
              </div>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-center mt-gutter-lg">
              Designed for future interoperability with iGOT Karmayogi and statistical institute training catalogues. Sample course items shown for demonstration.
            </p>
          </div>
        </div>
      </section>

      {/* 11. Role-Based Access Section */}
      <section id="about" className="reveal-section py-section-sm md:py-section-lg bg-light-surface-container-lowest border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy mb-gutter-sm">
              Built for every role in the statistical ecosystem
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Dedicated experiences for individual learners and training administrators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* For Learners */}
            <article className="bg-light-surface rounded-2xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-xl bg-soft-lavender text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">school</span>
                </div>
                <h3 className="font-headline text-headline-md text-midnight-navy">For Learners</h3>
                <ul className="flex flex-col gap-gutter-sm">
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-success-green" aria-hidden="true">check</span>
                    <span>Understand your competencies.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-success-green" aria-hidden="true">check</span>
                    <span>Discover personalized courses.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-success-green" aria-hidden="true">check</span>
                    <span>Track development.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-success-green" aria-hidden="true">check</span>
                    <span>Complete assessments and quizzes.</span>
                  </li>
                </ul>
              </div>
              <div>
                <a href="#dashboard-preview" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors">
                  <span>Explore Learner Experience</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>

            {/* For Administrators and Trainers */}
            <article className="bg-light-surface rounded-2xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-xl bg-midnight-navy text-on-midnight-navy flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">admin_panel_settings</span>
                </div>
                <h3 className="font-headline text-headline-md text-midnight-navy">For Administrators and Trainers</h3>
                <ul className="flex flex-col gap-gutter-sm">
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check</span>
                    <span>Manage competency frameworks.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check</span>
                    <span>Maintain course catalogues.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check</span>
                    <span>Upload learning materials.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check</span>
                    <span>Review and publish generated questions.</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check</span>
                    <span>Monitor learning activity.</span>
                  </li>
                </ul>
              </div>
              <div>
                <a href="#features" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-soft-lavender hover:border-light-primary transition-colors">
                  <span>Explore Admin Experience</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 12. Final CTA Section */}
      <section id="get-started" className="reveal-section py-section-sm md:py-section-lg bg-gradient-to-br from-midnight-navy via-midnight-navy to-royal-indigo text-on-midnight-navy">
        <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-midnight-navy text-balance" data-design-text-token="headline-lg">
            Your growth starts with understanding your skills.
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Take the next step towards a more capable, confident, and future-ready workforce.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-gutter-md pt-gutter-xs">
            <a href="/signin" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded bg-light-surface-container-lowest text-midnight-navy font-label text-label-lg shadow-lg hover:bg-soft-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-midnight-navy transition-colors">
              <span>Start Your Learning Journey</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Already have an account? <a href="/signin" className="underline text-on-midnight-navy hover:text-soft-lavender font-medium">Sign in.</a>
          </p>
        </div>
      </section>

    </main>

    {/* 13. Footer */}
    <footer className="bg-midnight-navy text-on-midnight-navy border-t border-dark-outline-variant py-gutter-2xl">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="10" fill="#233357"></rect>
                <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
                <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
                <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
              </svg>
              <span className="font-headline text-title-lg text-on-midnight-navy">Skill Intelligence</span>
            </div>
            <p className="font-body text-body-sm text-dark-on-surface-variant max-w-sm">
              Discover Your Skills. Identify Your Gaps. Shape Your Growth. An AI-enabled competency and learning platform for India's Official Statistical System.
            </p>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase text-dark-on-surface-variant">Platform</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm">
              <li><a href="#features" className="text-on-midnight-navy hover:text-dark-primary transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-on-midnight-navy hover:text-dark-primary transition-colors">How It Works</a></li>
              <li><a href="/signin" className="text-on-midnight-navy hover:text-dark-primary transition-colors">Sign In</a></li>
              <li><a href="/signin" className="text-on-midnight-navy hover:text-dark-primary transition-colors">Get Started</a></li>
            </ul>
          </div>

          {/* Governance & Contact */}
          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase text-dark-on-surface-variant">Information & Support</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm">
              <li><a href="#about" className="text-on-midnight-navy hover:text-dark-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#about" className="text-on-midnight-navy hover:text-dark-primary transition-colors">Terms of Use</a></li>
              <li className="text-dark-on-surface-variant">Contact: support@skillintelligence.in</li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-dark-on-surface-variant">
          <p>Skill Intelligence — Professional Competency & Learning Platform</p>
          <p>Built for clarity, trust, and continuous capability development.</p>
        </div>
      </div>
    </footer>
  </div>

  


     {'}'}
        {'}'});
      {'}'}
    {'}'})();
    </div>
  );
}
