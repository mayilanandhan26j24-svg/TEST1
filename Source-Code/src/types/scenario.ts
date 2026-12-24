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
