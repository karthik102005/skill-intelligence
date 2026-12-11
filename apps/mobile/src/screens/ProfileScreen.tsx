import React, { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { UpdateProfileSchema } from '@skill-intelligence/validation';
import { ApiClientError } from '@skill-intelligence/shared';
import { Banner, Badge, Card, InputField, PrimaryButton, ProgressBar, ScreenContainer } from '../components/ui';
import { useMobileAuth } from '../context/AuthContext';
import { COLORS } from '../theme/tokens';

export function ProfileScreen() {
  const { profile, saveProfile } = useMobileAuth();
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('');
  const [jobRole, setJobRole] = useState('Statistical Officer');
  const [workDomain, setWorkDomain] = useState('');
  const [learningGoal, setLearningGoal] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; msg: string } | null>(null);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.fullName || '');
    setDepartment(profile.department || '');
    setJobRole(profile.jobRole || 'Statistical Officer');
    setWorkDomain(profile.workDomain || '');
    setLearningGoal(profile.learningGoal || '');
    setSkillsText((profile.selfDeclaredSkills || []).join(', '));
  }, [profile]);

  const handleSave = async () => {
    setFeedback(null);
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsed = UpdateProfileSchema.safeParse({
      fullName,
      department: department || undefined,
      jobRole: jobRole || undefined,
      workDomain: workDomain || undefined,
      selfDeclaredSkills: skills,
      learningGoal: learningGoal || undefined,
    });
    if (!parsed.success) {
      setFeedback({ tone: 'error', msg: parsed.error.issues[0]?.message || 'Check your profile inputs.' });
      return;
    }

    setSaving(true);
    try {
      await saveProfile(parsed.data);
      setFeedback({ tone: 'success', msg: 'Profile updated.' });
    } catch (err) {
      setFeedback({ tone: 'error', msg: err instanceof ApiClientError ? err.message : 'Unable to save profile.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer keyboardAware>
      <Card>
        <Badge label={`${profile?.completionPercent ?? 0}% complete`} tone="primary" />
        <Text style={styles.title}>Employee Profile</Text>
        <ProgressBar value={profile?.completionPercent ?? 0} />
        <Text style={styles.note}>
          Self-declared skills inform learning guidance only and do not count as validated assessment evidence.
        </Text>
      </Card>

      <Card>
        {feedback ? <Banner tone={feedback.tone} message={feedback.msg} /> : null}
        <InputField label="Employee Name *" value={fullName} onChangeText={setFullName} />
        <InputField label="Department" value={department} onChangeText={setDepartment} placeholder="National Sample Survey Division" />
        <InputField label="Job Role" value={jobRole} onChangeText={setJobRole} placeholder="Statistical Officer" />
        <InputField label="Work Domain" value={workDomain} onChangeText={setWorkDomain} placeholder="Survey Design, Price Statistics" />
        <InputField
          label="Self-declared Skills (comma-separated, optional)"
          value={skillsText}
          onChangeText={setSkillsText}
          placeholder="Survey Sampling, R, SQL"
        />
        <InputField
          label="Learning Goal (optional)"
          value={learningGoal}
          onChangeText={setLearningGoal}
          placeholder="Improve seasonal adjustment proficiency"
          multiline
        />
        <PrimaryButton title="Save Profile" onPress={handleSave} loading={saving} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '800', color: COLORS.navy },
  note: { fontSize: 12, color: COLORS.muted, lineHeight: 18 },
});
