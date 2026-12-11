import AssessmentMarkup from './markup/AssessmentMarkup.jsx';
import { assessment } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function Assessment() {
  usePageBehavior(assessment, 'Competency Assessment — Skill Intelligence');
  return <AssessmentMarkup />;
}
