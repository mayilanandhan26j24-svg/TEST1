import type { ID, ISODateString } from './common';
import type { ComplaintCategory } from './complaint';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface LearningTopic {
  id: ID;
  title: string;
  summary: string;
  category: ComplaintCategory;
  difficulty: DifficultyLevel;
  readingTimeMinutes: number;
  sampleOpening: string;
  keyTakeaways: readonly string[];
  checklist: readonly string[];
}

export interface TopicExampleMessage {
  subject: string;
  body: string;
}

export interface LearningTopicDetail {
  overview: string;
  commonCauses: readonly string[];
  recommendedActions: readonly string[];
  communicationTips: readonly string[];
  evidenceChecklist: readonly string[];
  escalationSteps: readonly string[];
  exampleMessage: TopicExampleMessage;
  relatedTopicIds: readonly ID[];
}

export interface RecentlyViewedEntry {
  topicId: ID;
  viewedAt: ISODateString;
}
