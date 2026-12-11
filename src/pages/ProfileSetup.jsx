import ProfileSetupMarkup from './markup/ProfileSetupMarkup.jsx';
import { profileSetup } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function ProfileSetup() {
  usePageBehavior(profileSetup, 'Learner Profile & Role Setup — Skill Intelligence');
  return <ProfileSetupMarkup />;
}
