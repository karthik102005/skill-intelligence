export default function ProfileSetupMarkup() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-soft-lavender selection:text-midnight-navy min-h-screen">
<div className="min-h-[1024px] flex flex-col overflow-x-hidden" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Minimal Onboarding Header */}
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-gutter-sm">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="10" fill="#14213D"></rect>
            <path d="M10 24V18.5C10 17.6716 10.6716 17 11.5 17H13.5C14.3284 17 15 17.6716 15 18.5V24H10Z" fill="#EEF0FF"></path>
            <path d="M16.5 24V14.5C16.5 13.6716 17.1716 13 18 13H20C20.8284 13 21.5 13.6716 21.5 14.5V24H16.5Z" fill="#4F46E5"></path>
            <path d="M23 24V11.5C23 10.6716 23.6716 10 24.5 10H26.5C27.3284 10 28 10.6716 28 11.5V24H23Z" fill="#2563EB"></path>
          </svg>
          <span className="font-headline text-title-md text-midnight-navy">Skill Intelligence</span>
        </a>
        <span className="font-label text-label-md px-3 py-1 rounded-full bg-soft-lavender text-on-soft-lavender">Step 1 of 2 • Profile Setup</span>
      </div>
    </header>

    <main className="flex-1 py-gutter-xl">
      <div className="max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg">

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-primary">Personalize Your Experience</span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">
            Create your professional profile
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Add your role, department, and existing skills so we can calibrate your competency benchmarks.
          </p>
        </div>

        <form className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">

          {/* Connected Google Account Pill */}
          <div className="p-gutter-md rounded-xl bg-light-surface border border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded-full bg-midnight-navy text-on-midnight-navy flex items-center justify-center font-label text-label-md">AS</div>
              <div>
                <p className="font-title text-title-md text-midnight-navy">Ananya Sharma</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Signed in via Google • ananya.sharma@stat.gov.in</p>
              </div>
            </div>
            <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-success-container text-on-success-container">Verified</span>
          </div>

          {/* Professional Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="profile-role" className="font-label text-label-md text-midnight-navy">Current Role / Designation</label>
              <select id="profile-role" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" defaultValue="Senior Statistical Officer (SSO)">
                <option>Senior Statistical Officer (SSO)</option>
                <option>Junior Statistical Officer (JSO)</option>
                <option>Assistant Director (ISS)</option>
                <option>Deputy Director</option>
                <option>Data Analyst / Researcher</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="profile-dept" className="font-label text-label-md text-midnight-navy">Department / Division</label>
              <select id="profile-dept" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" defaultValue="National Sample Survey Division">
                <option>National Sample Survey Division</option>
                <option>Price Statistics Division</option>
                <option>National Accounts Division</option>
                <option>Data Informatics & Innovation</option>
                <option>State Directorate of Economics & Statistics</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="profile-exp" className="font-label text-label-md text-midnight-navy">Years of Experience</label>
              <select id="profile-exp" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" defaultValue="3–6 Years">
                <option>0–2 Years</option>
                <option>3–6 Years</option>
                <option>7–12 Years</option>
                <option>12+ Years</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="profile-goal" className="font-label text-label-md text-midnight-navy">Primary Development Goal</label>
              <select id="profile-goal" className="w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" defaultValue="Strengthen Core Statistical Methods">
                <option>Strengthen Core Statistical Methods</option>
                <option>Adopt Modern Data Dissemination (SDMX)</option>
                <option>Prepare for Leadership & Cadre Progression</option>
              </select>
            </div>
          </div>

          {/* Existing Skills Selector */}
          <div className="flex flex-col gap-gutter-sm">
            <label className="font-label text-label-md text-midnight-navy">Select Your Existing Skills</label>
            <p className="font-body text-body-sm text-light-on-surface-variant">Click to toggle competencies you already apply in your current role.</p>
            <div className="flex flex-wrap gap-gutter-sm pt-1">
              <button type="button" className="skill-chip px-3.5 py-2 rounded-full font-label text-label-md bg-soft-lavender border border-light-primary text-on-soft-lavender transition-colors">Survey Sampling ✓</button>
              <button type="button" className="skill-chip px-3.5 py-2 rounded-full font-label text-label-md bg-soft-lavender border border-light-primary text-on-soft-lavender transition-colors">Data Validation ✓</button>
              <button type="button" className="skill-chip px-3.5 py-2 rounded-full font-label text-label-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender transition-colors">Time Series Analysis</button>
              <button type="button" className="skill-chip px-3.5 py-2 rounded-full font-label text-label-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender transition-colors">Index Number Theory</button>
              <button type="button" className="skill-chip px-3.5 py-2 rounded-full font-label text-label-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-soft-lavender transition-colors">SDMX Standards</button>
              <button type="button" className="skill-chip px-3.5 py-2 rounded-full font-label text-label-md bg-soft-lavender border border-light-primary text-on-soft-lavender transition-colors">Official Data Ethics ✓</button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <span className="font-body text-body-sm text-light-on-surface-variant">You can update these details anytime in your profile.</span>
            <button id="save-profile-btn" type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors shadow-sm">
              <span>Save & Start Competency Assessment</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </form>
      </div>
    </main>
  </div>
    </div>
  );
}
