import SkillGapMarkup from './markup/SkillGapMarkup.jsx';
import { skillGap } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function SkillGap() {
  usePageBehavior(skillGap, 'Skill Gap Analysis & Recommendations — Skill Intelligence');
  return <SkillGapMarkup />;
}
