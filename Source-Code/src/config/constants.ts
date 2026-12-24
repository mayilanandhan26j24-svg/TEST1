export const STORAGE_KEYS = {
  savedCollections: 'fixora.collections.v1',
  userPreferences: 'fixora.preferences.v1',
  authSession: 'fixora.session.v1',
} as const;

export const COMPLAINT_CATEGORIES = [
  'plumbing',
  'electrical',
  'maintenance',
  'security',
  'cleanliness',
  'noise',
  'parking',
  'other',
] as const;

export const COMPLAINT_PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;

export const COMPLAINT_STATUSES = [
  'open',
  'in_progress',
  'resolved',
  'closed',
] as const;

export const DEFAULT_PAGE_SIZE = 20;
