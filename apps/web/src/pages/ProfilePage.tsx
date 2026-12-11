import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UpdateProfileSchema } from '@skill-intelligence/validation';
import { ApiClientError } from '@skill-intelligence/shared';
import { PageShell, PageHeading, Card, Badge, ProgressBar } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext';

const SKILL_SUGGESTIONS = [
  'Survey Sampling',
  'Time Series',
  'National Accounts',
  'Price Statistics',
  'Python',
  'R',
  'SQL',
  'SDMX',
  'Data Quality',
  'Cybersecurity',
  'Project Management',
];

export default function ProfilePage() {
  const { profile, saveProfile } = useAuth();
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  const [jobRole, setJobRole] = useState('Statistical Officer');
  const [workDomain, setWorkDomain] = useState('');
  const [education, setEducation] = useState('');
  const [yearsExperience, setYearsExperience] = useState('');
  const [previousTraining, setPreviousTraining] = useState('');
  const [learningGoal, setLearningGoal] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.fullName || '');
    setDepartment(profile.department || '');
    setDesignation(profile.designation || '');
    setJobRole(profile.jobRole || 'Statistical Officer');
    setWorkDomain(profile.workDomain || '');
    setEducation(profile.education || '');
    setYearsExperience(profile.yearsExperience != null ? String(profile.yearsExperience) : '');
    setPreviousTraining(profile.previousTraining || '');
    setLearningGoal(profile.learningGoal || '');
    setSkills(profile.selfDeclaredSkills || []);
  }, [profile]);

  const toggleSkill = (skill: string) => {
    setSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const parsed = UpdateProfileSchema.safeParse({
      fullName,
      department: department || undefined,
      designation: designation || undefined,
      jobRole: jobRole || undefined,
      workDomain: workDomain || undefined,
      education: education || undefined,
      yearsExperience: yearsExperience === '' ? null : Number(yearsExperience),
      selfDeclaredSkills: skills,
      previousTraining: previousTraining || undefined,
      learningGoal: learningGoal || undefined,
    });
    if (!parsed.success) {
      setStatusMessage({ tone: 'error', text: parsed.error.issues[0]?.message || 'Please check your profile fields.' });
      return;
    }

    setSaving(true);
    try {
      await saveProfile(parsed.data);
      setStatusMessage({ tone: 'success', text: 'Profile saved to backend.' });
    } catch (err) {
      setStatusMessage({
        tone: 'error',
        text: err instanceof ApiClientError ? err.message : 'Unable to save profile.',
      });
    } finally {
      setSaving(false);
    }
  };

  const field =
    'w-full rounded-lg border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary';

  return (
    <PageShell variant="learner" active="profile" title="Employee Profile">
      <PageHeading
        eyebrow="Learner Profile"
        badge={`${profile?.completionPercent ?? 0}% complete`}
        title="Employee Profile & Role Setup"
        description="Your role and statistical domain determine target proficiency benchmarks. Self-declared skills inform guidance only and are never treated as validated assessment evidence."
        action={
          <Link
            to="/app/assessments"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-electric-blue transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">quiz</span>
            Take Competency Assessment
          </Link>
        }
      />

      <Card className="p-gutter-lg flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <span className="font-title text-title-md text-midnight-navy">Profile completion</span>
          <span className="font-mono text-mono-md text-light-primary">{profile?.completionPercent ?? 0}%</span>
        </div>
        <ProgressBar value={profile?.completionPercent ?? 0} tone={profile?.completionPercent === 100 ? 'success' : 'primary'} />
      </Card>

      <Card className="p-gutter-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          {statusMessage && (
            <div
              role="alert"
              className={`p-3 rounded-lg border font-body text-body-sm ${
                statusMessage.tone === 'success'
                  ? 'bg-success-container border-success-green text-on-success-container'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Employee Name *</span>
              <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Official Email</span>
              <input disabled value={profile?.officialEmail || ''} className={`${field} opacity-70`} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Department / Organization</span>
              <input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="e.g. National Sample Survey Division" className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Designation</span>
              <input value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="e.g. Statistical Officer" className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Job Role / Cadre Track</span>
              <select value={jobRole} onChange={(e) => setJobRole(e.target.value)} className={field}>
                <option value="Junior Statistical Officer">Junior Statistical Officer</option>
                <option value="Statistical Officer">Statistical Officer</option>
                <option value="Senior Statistical Officer">Senior Statistical Officer</option>
                <option value="Deputy Director">Deputy Director</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Work / Statistical Domain</span>
              <input value={workDomain} onChange={(e) => setWorkDomain(e.target.value)} placeholder="e.g. Price Statistics, Survey Design" className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Education (optional)</span>
              <input value={education} onChange={(e) => setEducation(e.target.value)} placeholder="e.g. M.Sc. Statistics" className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Years of Experience (optional)</span>
              <input type="number" min={0} max={60} value={yearsExperience} onChange={(e) => setYearsExperience(e.target.value)} placeholder="0" className={field} />
            </label>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-midnight-navy">Self-declared skills (optional, not validated evidence)</span>
              <Badge tone="neutral">{skills.length} selected</Badge>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {SKILL_SUGGESTIONS.map((skill) => {
                const active = skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-full border font-label text-label-md transition-colors ${
                      active
                        ? 'bg-soft-lavender border-light-primary text-on-soft-lavender'
                        : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-soft-lavender/50'
                    }`}
                  >
                    {skill} {active ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Previous Training (optional)</span>
              <textarea rows={2} value={previousTraining} onChange={(e) => setPreviousTraining(e.target.value)} placeholder="Recent NSSTA or iGOT courses completed" className={field} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-midnight-navy">Learning Goal (optional)</span>
              <textarea rows={2} value={learningGoal} onChange={(e) => setLearningGoal(e.target.value)} placeholder="e.g. Build proficiency in seasonal adjustment and SDMX" className={field} />
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue disabled:opacity-60 transition-colors shadow-sm"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </Card>
    </PageShell>
  );
}
