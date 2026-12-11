import DashboardMarkup from './markup/DashboardMarkup.jsx';
import { dashboard } from '../behaviors.js';
import usePageBehavior from '../usePageBehavior.js';

export default function Dashboard() {
  usePageBehavior(dashboard, 'Learner Dashboard Overview — Skill Intelligence');
  return <DashboardMarkup />;
}
