import type { ID } from './common';
import type { ComplaintPriority } from './complaint';
import type { DifficultyLevel } from './learning';

export type EducationCategory =
  | 'noise'
  | 'maintenance'
  | 'water_leakage'
  | 'parking'
  | 'waste_management'
  | 'security'
  | 'pets'
  | 'common_area';

export interface GoodComplaintExample {
  subject: string;
  message: string;
}

export interface PoorComplaintExample {
  message: string;
  whyItFails: string;
}

export interface EducationalTopic {
  id: ID;
  slug: string;
  category: EducationCategory;
  title: string;
  summary: string;
  difficulty: DifficultyLevel;
  readingTimeMinutes: number;
  typicalPriority: ComplaintPriority;
  typicalResponseWindow: string;
  whenToReport: readonly string[];
  detailsToInclude: readonly string[];
  goodExample: GoodComplaintExample;
  poorExample: PoorComplaintExample;
  escalationPath: readonly string[];
  preventionTips: readonly string[];
  tags: readonly string[];
}
