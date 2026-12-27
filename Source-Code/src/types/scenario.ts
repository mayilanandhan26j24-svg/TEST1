import type { ID } from './common';
import type { ComplaintCategory, ComplaintPriority } from './complaint';

export interface ScenarioMessage {
  subject: string;
  body: string;
}

export interface ComplaintScenario {
  id: ID;
  title: string;
  situation: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  unitContext: string;
  recommendedResponse: string;
  sampleMessage: ScenarioMessage;
  expectedResolution: string;
  lessonsLearned: readonly string[];
  tags: readonly string[];
}

export type TimelineStageStatus = 'reported' | 'in_progress' | 'action' | 'resolved';

export interface TimelineEvent {
  time: string;
  stage: string;
  detail: string;
  status: TimelineStageStatus;
}

export interface InvolvedParty {
  role: string;
  responsibility: string;
}

export interface ComplaintScenarioDetail {
  severitySummary: string;
  timeline: readonly TimelineEvent[];
  involvedParties: readonly InvolvedParty[];
  evidenceUsed: readonly string[];
  communicationApproach: readonly string[];
  resolutionProcess: readonly string[];
  finalOutcome: string;
}

export interface RecentlyViewedExampleEntry {
  exampleId: ID;
  viewedAt: string;
}
