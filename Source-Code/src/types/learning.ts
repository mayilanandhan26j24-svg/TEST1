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

export interface RecentlyViewedEntry {
  topicId: ID;
  viewedAt: ISODateString;
}
