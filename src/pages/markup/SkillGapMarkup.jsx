export default function SkillGapMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] flex flex-col overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Learner Portal Top App Bar */}
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex items-center justify-between h-16 gap-gutter-md">
          {/* Brand */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
              <rect width="36" height="36" rx="10" fill="#14213D"></rect>
              <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
              <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
              <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
              <circle cx="25.5" cy="7.5" r="2" fill="#16A34A"></circle>
            </svg>
            <span className="font-headline text-title-md sm:text-title-lg text-midnight-navy" data-design-text-token="title-lg">Skill Intelligence</span>
          </div>

          {/* App Navigation */}
          <nav aria-label="Learner Workspace Navigation" className="hidden lg:flex items-center gap-gutter-xs">
            <a href="/dashboard" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Overview</a>
            <a href="/assessment" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Competency Assessment</a>
            <a href="/skill-gap" aria-current="page" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2 rounded">Skill Gap & Learning</a>
            <a href="/skill-gap#recommendations" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Sample Catalogue</a>
          </nav>

          {/* Learner Profile + Mobile Toggle */}
          <div className="flex items-center gap-gutter-sm">
            <div className="hidden sm:flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant">
              <div className="w-7 h-7 rounded-full bg-midnight-navy text-on-midnight-navy flex items-center justify-center font-label text-label-sm">AS</div>
              <div className="leading-tight">
                <p className="font-label text-label-md text-light-on-surface">Ananya Sharma</p>
                <p className="font-body text-label-sm text-light-on-surface-variant">Senior Statistical Officer</p>
              </div>
            </div>

            <button id="portal-menu-toggle" type="button" aria-label="Toggle workspace menu" aria-expanded="false" aria-controls="portal-mobile-nav" className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender">
              <span id="portal-menu-icon" className="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div id="portal-mobile-nav" className="hidden lg:hidden pb-gutter-md border-t border-light-outline-variant pt-gutter-sm">
          <nav aria-label="Mobile Workspace Navigation" className="flex flex-col gap-gutter-xs">
            <a href="/dashboard" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Overview</a>
            <a href="/assessment" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Competency Assessment</a>
            <a href="/skill-gap" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2.5 rounded">Skill Gap & Learning</a>
            <a href="/skill-gap#recommendations" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Sample Catalogue</a>
          </nav>
        </div>
      </div>
    </header>

    <main className="flex-1 py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">

        {/* Page Header & Benchmark Context */}
        <section id="overview" className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">Learner Competency Intelligence</span>
              <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-soft-lavender text-on-soft-lavender">Role: Statistical Officer • Track B</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance" data-design-text-token="headline-lg">
              Skill Gap Analysis & Learning Recommendations
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Compare your current assessment proficiency against target role benchmarks and review explainable course recommendations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <a href="#recommendations" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_stories</span>
              <span>View 3 Recommended Courses</span>
            </a>
          </div>
        </section>

        {/* Summary KPI Strip */}
        <section aria-label="Competency Summary Metrics" className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div>
              <p className="font-label text-label-md text-light-on-surface-variant">Overall Competency Score</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="font-headline text-headline-lg text-midnight-navy tabular-nums">78</span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">/ 100</span>
              </div>
              <p className="font-body text-body-sm text-on-success-container mt-1 font-medium">Target benchmark: 85</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-soft-lavender text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">speed</span>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div>
              <p className="font-label text-label-md text-light-on-surface-variant">Priority Skill Gaps</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="font-headline text-headline-lg text-midnight-navy tabular-nums">3</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">of 5 competencies</span>
              </div>
              <p className="font-body text-body-sm text-on-warning-container mt-1 font-medium">Highest gap: +22% in Time Series</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">troubleshoot</span>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div>
              <p className="font-label text-label-md text-light-on-surface-variant">Personalized Pathway</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="font-headline text-headline-lg text-light-primary tabular-nums">3</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">courses matched</span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Estimated time: 10h 30m</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-success-container text-on-success-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">route</span>
            </div>
          </article>
        </section>

        {/* Main Two-Column Analytical Workspace */}
        <div id="skill-gaps" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">

          {/* Left Column: Skill Gap Comparison Matrix */}
          <section className="lg:col-span-7 bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
              <div>
                <h2 className="font-headline text-headline-sm text-midnight-navy">Competency Gap Comparison</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">Current assessment score compared with role target</p>
              </div>
              <div className="flex items-center gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-light-primary"></span>Current</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-midnight-navy/25"></span>Target</span>
              </div>
            </div>

            {/* Interactive Filter Pills */}
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter competencies by status">
              <button type="button" data-filter="all" className="gap-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-md bg-midnight-navy text-on-midnight-navy transition-colors">All Competencies (5)</button>
              <button type="button" data-filter="gap" className="gap-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender transition-colors">Priority Gaps (3)</button>
              <button type="button" data-filter="target" className="gap-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender transition-colors">On Target (2)</button>
            </div>

            {/* Competency Rows */}
            <div id="competency-list" className="flex flex-col gap-gutter-md">
              {/* Row 1 */}
              <div data-status="gap" className="competency-row p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-midnight-navy">Time Series & Seasonal Adjustment</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Statistical Methods • Last assessed 10 days ago</p>
                  </div>
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container tabular-nums">+22% Gap to Target</span>
                </div>
                <div className="relative w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div className="absolute inset-y-0 left-0 bg-midnight-navy/25 rounded-full" style={{"width": "80%"}}></div>
                  <div className="absolute inset-y-0 left-0 bg-light-primary rounded-full" style={{"width": "58%"}}></div>
                </div>
                <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  <span>Current: 58%</span>
                  <span>Target: 80%</span>
                </div>
              </div>

              {/* Row 2 */}
              <div data-status="gap" className="competency-row p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-midnight-navy">SDMX & Open Data Dissemination</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Data Engineering & Standards • Last assessed 14 days ago</p>
                  </div>
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container tabular-nums">+22% Gap to Target</span>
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
              <div data-status="gap" className="competency-row p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-midnight-navy">Index Number & Price Statistics</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Economic Statistics • Last assessed 1 week ago</p>
                  </div>
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container tabular-nums">+18% Gap to Target</span>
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

              {/* Row 4 */}
              <div data-status="target" className="competency-row p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-midnight-navy">Survey Sampling & Design</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Survey Operations • Last assessed 2 days ago</p>
                  </div>
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-success-container text-on-success-container tabular-nums">On Target</span>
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

              {/* Row 5 */}
              <div data-status="target" className="competency-row p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-midnight-navy">Official Data Governance & Ethics</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Governance • Last assessed 3 weeks ago</p>
                  </div>
                  <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-success-container text-on-success-container tabular-nums">On Target</span>
                </div>
                <div className="relative w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div className="absolute inset-y-0 left-0 bg-midnight-navy/25 rounded-full" style={{"width": "80%"}}></div>
                  <div className="absolute inset-y-0 left-0 bg-success-green rounded-full" style={{"width": "86%"}}></div>
                </div>
                <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  <span>Current: 86%</span>
                  <span>Target: 80%</span>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Explainable Personalized Learning Recommendations */}
          <section id="recommendations" className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-headline-sm text-midnight-navy">Recommended Learning Path</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">Sample catalogue courses matched to your competency gaps</p>
              </div>
            </div>

            {/* Course Card 1 */}
            <article className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Intermediate</span>
                <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">4h 30m</span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-midnight-navy">Applied Time Series & Seasonal Adjustment</h3>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Time Series</span>
                  <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">X-13ARIMA</span>
                </div>
              </div>
              <div className="p-gutter-sm rounded-lg bg-soft-lavender/70 border border-light-outline-variant">
                <p className="font-body text-body-sm text-on-soft-lavender">
                  <strong>Why recommended:</strong> Directly addresses your +22% competency gap in Time Series & Seasonal Adjustment.
                </p>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">In Progress • 35%</span>
                <button type="button" className="course-action-btn px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-electric-blue transition-colors">
                  Continue Module
                </button>
              </div>
            </article>

            {/* Course Card 2 */}
            <article className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Foundational</span>
                <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">2h 45m</span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-midnight-navy">SDMX Metadata & Open Data Exchange</h3>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">SDMX</span>
                  <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Dissemination</span>
                </div>
              </div>
              <div className="p-gutter-sm rounded-lg bg-soft-lavender/70 border border-light-outline-variant">
                <p className="font-body text-body-sm text-on-soft-lavender">
                  <strong>Why recommended:</strong> Selected for your +22% gap in SDMX & Open Data Dissemination.
                </p>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Not Started</span>
                <button type="button" className="course-action-btn px-gutter-md py-2 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-soft-lavender hover:border-light-primary transition-colors">
                  Start Course
                </button>
              </div>
            </article>

            {/* Course Card 3 */}
            <article className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md px-2.5 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Intermediate</span>
                <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">3h 15m</span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-midnight-navy">Consumer Price Index & Weighting</h3>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Index Theory</span>
                  <span className="font-label text-label-sm px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface">Price Stats</span>
                </div>
              </div>
              <div className="p-gutter-sm rounded-lg bg-soft-lavender/70 border border-light-outline-variant">
                <p className="font-body text-body-sm text-on-soft-lavender">
                  <strong>Why recommended:</strong> Bridges your +18% gap in Index Number & Price Statistics.
                </p>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Not Started</span>
                <button type="button" className="course-action-btn px-gutter-md py-2 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-soft-lavender hover:border-light-primary transition-colors">
                  Start Course
                </button>
              </div>
            </article>

            {/* Ecosystem Readiness Note */}
            <div id="catalogue" className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">hub</span>
              <div>
                <p className="font-title text-title-md text-midnight-navy">iGOT Karmayogi Integration Readiness</p>
                <p className="font-body text-body-sm text-light-on-surface mt-0.5">
                  Recommendations are structured for future interoperability with the iGOT Karmayogi learning ecosystem. Sample catalogue items are shown above.
                </p>
              </div>
            </div>
          </section>
        </div>

      </div>
    </main>
  </div>
    </div>
  );
}
