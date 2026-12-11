export default function DashboardMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] flex flex-col overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Learner Portal Top App Bar (Matches SkillGapAnalysisRecommendations shell) */}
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
            <a href="/dashboard" aria-current="page" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2 rounded">Overview</a>
            <a href="/assessment" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary px-3 py-2 rounded transition-colors">Competency Assessment</a>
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
            <button id="dash-menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="dash-mobile-nav" className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-soft-lavender">
              <span id="dash-menu-icon" className="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        <div id="dash-mobile-nav" className="hidden lg:hidden pb-gutter-md border-t border-light-outline-variant pt-gutter-sm">
          <nav aria-label="Mobile Workspace Navigation" className="flex flex-col gap-gutter-xs">
            <a href="/dashboard" className="font-label text-label-lg text-light-primary bg-soft-lavender px-3 py-2.5 rounded">Overview</a>
            <a href="/assessment" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Competency Assessment</a>
            <a href="/skill-gap" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Skill Gap & Learning</a>
            <a href="/skill-gap#recommendations" className="font-label text-label-lg text-light-on-surface px-3 py-2.5 rounded hover:bg-soft-lavender">Sample Catalogue</a>
          </nav>
        </div>
      </div>
    </header>

    <main id="overview" className="flex-1 py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">

        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy">Welcome back, Ananya Sharma</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">National Sample Survey Division • Track B Competency Pathway</p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <a href="/assessment" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors shadow-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">quiz</span>
              <span>Take Competency Assessment</span>
            </a>
          </div>
        </section>

        {/* Top Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">Overall Competency Score</p>
            <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">78 / 100</p>
            <p className="font-body text-body-sm text-on-success-container mt-1 font-medium">+6 pts this quarter</p>
          </article>
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">Competencies On Target</p>
            <p className="font-headline text-headline-md text-midnight-navy tabular-nums mt-1">2 of 5</p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">3 priority gaps identified</p>
          </article>
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">Active Courses</p>
            <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">3 Courses</p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Matched to your skill gaps</p>
          </article>
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">Learning Progress</p>
            <p className="font-headline text-headline-md text-on-success-container tabular-nums mt-1">+24%</p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Quarter over quarter</p>
          </article>
        </section>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">

          {/* Left 8 cols: Competency Categories + Chart + Recommended Courses */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            {/* Competency Categories */}
            <section className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-midnight-navy">Competency Categories</h2>
                <span className="font-label text-label-md text-light-primary">Role Benchmark: 85%</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-title text-title-md text-midnight-navy">Statistical Methodology</span>
                    <span className="font-mono text-mono-md text-on-success-container tabular-nums">84%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                    <div className="h-full bg-success-green rounded-full" style={{"width": "84%"}}></div>
                  </div>
                </div>
                <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-title text-title-md text-midnight-navy">Data Dissemination (SDMX)</span>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">63%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                    <div className="h-full bg-light-primary rounded-full" style={{"width": "63%"}}></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Learning Progress Chart */}
            <section className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-midnight-navy">Learning Progress Over Time</h2>
                <span className="font-label text-label-md text-light-on-surface-variant">Jul – Dec</span>
              </div>
              <svg viewBox="0 0 480 110" className="w-full h-28" role="img" aria-label="Learning progress chart from July to December">
                <line x1="0" y1="25" x2="480" y2="25" stroke="#E2E8F0" strokeDasharray="4 4"></line>
                <line x1="0" y1="55" x2="480" y2="55" stroke="#E2E8F0" strokeDasharray="4 4"></line>
                <line x1="0" y1="85" x2="480" y2="85" stroke="#E2E8F0" strokeDasharray="4 4"></line>
                <path d="M20 86 L110 76 L200 64 L290 54 L380 36 L460 20" fill="none" stroke="#4F46E5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <circle cx="20" cy="86" r="4" fill="#4F46E5"></circle>
                <circle cx="110" cy="76" r="4" fill="#4F46E5"></circle>
                <circle cx="200" cy="64" r="4" fill="#4F46E5"></circle>
                <circle cx="290" cy="54" r="4" fill="#4F46E5"></circle>
                <circle cx="380" cy="36" r="4" fill="#4F46E5"></circle>
                <circle cx="460" cy="20" r="5" fill="#16A34A"></circle>
              </svg>
            </section>
          </div>

          {/* Right 4 cols: Recent Activity & Upcoming Tasks */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <section className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-midnight-navy">Recent Assessment Activity</h2>
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between py-2 border-b border-light-outline-variant">
                  <div>
                    <p className="font-body text-body-sm font-medium text-light-on-surface">Survey Sampling Quiz</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">2 days ago</p>
                  </div>
                  <span className="font-mono text-mono-md text-on-success-container tabular-nums">88%</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-body text-body-sm font-medium text-light-on-surface">Price Index Diagnostics</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">1 week ago</p>
                  </div>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">62%</span>
                </div>
              </div>
            </section>

            <section className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-midnight-navy">Upcoming Learning Tasks</h2>
              <ul className="flex flex-col gap-gutter-sm">
                <li className="p-gutter-sm rounded-lg bg-light-surface border border-light-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-light-primary mt-0.5" aria-hidden="true">play_circle</span>
                  <div>
                    <p className="font-body text-body-sm font-medium text-light-on-surface">Module 2: Seasonal Adjustment</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">45 mins remaining</p>
                  </div>
                </li>
                <li className="p-gutter-sm rounded-lg bg-light-surface border border-light-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-electric-blue mt-0.5" aria-hidden="true">assignment</span>
                  <div>
                    <p className="font-body text-body-sm font-medium text-light-on-surface">SDMX Knowledge Check</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">10 approved questions</p>
                  </div>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  </div>
    </div>
  );
}
