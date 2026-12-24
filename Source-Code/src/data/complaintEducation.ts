import rawEducationalTopics from './complaintEducation.json';
import type {
  DifficultyLevel,
  EducationCategory,
  EducationalTopic,
} from '@/types';

export const EDUCATIONAL_TOPICS: readonly EducationalTopic[] =
  rawEducationalTopics as readonly EducationalTopic[];

export const EDUCATION_CATEGORY_LABELS: Record<EducationCategory, string> = {
  noise: 'Noise Complaints',
  maintenance: 'Maintenance Issues',
  water_leakage: 'Water Leakage',
  parking: 'Parking Disputes',
  waste_management: 'Waste Management',
  security: 'Security Concerns',
  pets: 'Pet Complaints',
  common_area: 'Common-Area Problems',
};

export const EDUCATION_CATEGORIES = Object.keys(
  EDUCATION_CATEGORY_LABELS,
) as EducationCategory[];

export interface EducationFilterOptions {
  search?: string;
  category?: EducationCategory | 'all';
  difficulty?: DifficultyLevel | 'all';
}

export function getEducationalTopicBySlug(slug: string): EducationalTopic | undefined {
  return EDUCATIONAL_TOPICS.find((topic) => topic.slug === slug);
}

export function getEducationalTopicsByCategory(
  category: EducationCategory,
): EducationalTopic[] {
  return EDUCATIONAL_TOPICS.filter((topic) => topic.category === category);
}

export function filterEducationalTopics({
  search = '',
  category = 'all',
  difficulty = 'all',
}: EducationFilterOptions): EducationalTopic[] {
  const normalized = search.trim().toLowerCase();

  return EDUCATIONAL_TOPICS.filter((topic) => {
    if (category !== 'all' && topic.category !== category) return false;
    if (difficulty !== 'all' && topic.difficulty !== difficulty) return false;
    if (!normalized) return true;

    const searchable = [
      topic.title,
      topic.summary,
      EDUCATION_CATEGORY_LABELS[topic.category],
      topic.tags.join(' '),
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalized);
  });
}
