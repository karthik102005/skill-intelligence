import SignInMarkup from './markup/SignInMarkup.jsx';
import { signIn } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function SignIn() {
  usePageBehavior(signIn, 'Sign In — Skill Intelligence');
  return <SignInMarkup />;
}
