import rawScenarios from './complaintScenarios.json';
import type { ComplaintScenario } from '@/types';

export const COMPLAINT_SCENARIOS: readonly ComplaintScenario[] =
  rawScenarios as readonly ComplaintScenario[];
