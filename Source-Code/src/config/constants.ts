export const STORAGE_KEYS = {
  savedCollections: 'fixora.collections.v1',
  userPreferences: 'fixora.preferences.v1',
  authSession: 'fixora.session.v1',
  authUsers: 'fixora.auth.users.v1',
  completedTopics: 'fixora.learning.completed.v1',
  recentlyViewedTopics: 'fixora.learning.recent.v1',
  recentlyViewedExamples: 'fixora.examples.recent.v1',
  savedTopicIds: 'fixora.learning.saved.v1',
  savedScenarioIds: 'fixora.examples.saved.v1',
  guideCompletedSteps: 'fixora.guide.steps.v1',
  guideDraft: 'fixora.guide.draft.v1',
  complaintDraft: 'fixora.complaints.draft.v1',
  draftComplaints: 'fixora.complaints.drafts.v1',
  submittedComplaints: 'fixora.complaints.submitted.v1',
  trackingOverrides: 'fixora.tracking.overrides.v1',
  adminContentOverrides: 'fixora.admin.content.v1',
  adminCustomContent: 'fixora.admin.customContent.v1',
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
