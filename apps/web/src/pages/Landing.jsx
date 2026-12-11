import LandingMarkup from './markup/LandingMarkup.jsx';
import { landing } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function Landing() {
  usePageBehavior(landing, 'Skill Intelligence — AI-Powered Professional Development');
  return <LandingMarkup />;
}
