import QuizStudioMarkup from './markup/QuizStudioMarkup.jsx';
import { quizStudio } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function QuizStudio() {
  usePageBehavior(quizStudio, 'AI Quiz Generation & Review — Skill Intelligence');
  return <QuizStudioMarkup />;
}
