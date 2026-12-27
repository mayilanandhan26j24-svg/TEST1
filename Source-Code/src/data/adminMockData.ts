import type { ComplaintCategory, ID, ISODateString } from '@/types';
import { COMPLAINT_SCENARIOS } from './complaintScenarios';
import { LEARNING_TOPICS } from './learningTopics';

export type ContentPublishStatus = 'published' | 'draft' | 'archived';

export interface AdminContentItem {
  id: ID;
  title: string;
  type: 'topic' | 'example';
  category: ComplaintCategory;
  status: ContentPublishStatus;
  views: number;
  bookmarks: number;
  updatedAt: ISODateString;
}

export interface AdminActivityEvent {
  id: ID;
  actor: string;
  role: 'resident' | 'staff' | 'admin';
  action: string;
  target: string;
  timestamp: ISODateString;
}

export interface AdminResidentSummary {
  id: ID;
  name: string;
  email: string;
  unit: string;
  role: 'resident' | 'staff' | 'admin';
  complaintsFiled: number;
  savedItems: number;
  lastActive: ISODateString;
}

const DEFAULT_VIEWS = [214, 189, 162, 148, 134, 121, 118, 106, 98, 92, 85, 79];
const DEFAULT_BOOKMARKS = [48, 39, 31, 27, 25, 22, 19, 17, 15, 14, 11, 9];

export const INITIAL_ADMIN_CONTENT: readonly AdminContentItem[] = [
  ...LEARNING_TOPICS.map((topic, index) => ({
    id: topic.id,
    title: topic.title,
    type: 'topic' as const,
    category: topic.category,
    status: 'published' as ContentPublishStatus,
    views: DEFAULT_VIEWS[index % DEFAULT_VIEWS.length],
    bookmarks: DEFAULT_BOOKMARKS[index % DEFAULT_BOOKMARKS.length],
    updatedAt: '2026-12-20T10:00:00Z',
  })),
  ...COMPLAINT_SCENARIOS.map((scenario, index) => ({
    id: scenario.id,
    title: scenario.title,
    type: 'example' as const,
    category: scenario.category,
    status: index === 9 ? ('draft' as ContentPublishStatus) : ('published' as ContentPublishStatus),
    views: Math.max(60, 175 - index * 11),
    bookmarks: Math.max(8, 34 - index * 3),
    updatedAt: '2026-12-22T14:30:00Z',
  })),
];

export const MOCK_ACTIVITY_FEED: readonly AdminActivityEvent[] = [
  {
    id: 'act-1',
    actor: 'A. Sharma',
    role: 'resident',
    action: 'submitted a complaint',
    target: 'FX-2026-1024 · Missed dry-waste pickup',
    timestamp: '2026-12-27T11:10:00Z',
  },
  {
    id: 'act-2',
    actor: 'R. Nair',
    role: 'staff',
    action: 'acknowledged ticket',
    target: 'FX-2026-1031 · Basement RFID reader',
    timestamp: '2026-12-26T08:40:00Z',
  },
  {
    id: 'act-3',
    actor: 'Facility Manager',
    role: 'staff',
    action: 'updated progress to In Progress',
    target: 'FX-2026-1042 · Master bath ceiling seepage',
    timestamp: '2026-12-26T15:15:00Z',
  },
  {
    id: 'act-4',
    actor: 'M. Kumar',
    role: 'staff',
    action: 'marked resolved',
    target: 'FX-2026-1055 · Stairwell B LED panels',
    timestamp: '2026-12-24T11:30:00Z',
  },
  {
    id: 'act-5',
    actor: 'P. Menon',
    role: 'resident',
    action: 'bookmarked 3 guides',
    target: 'Plumbing & Water Leakage collection',
    timestamp: '2026-12-23T18:20:00Z',
  },
  {
    id: 'act-6',
    actor: 'Committee Admin',
    role: 'admin',
    action: 'published new guide',
    target: 'Multi-Unit Escalation Summaries',
    timestamp: '2026-12-22T09:05:00Z',
  },
];

export const MOCK_RESIDENTS: readonly AdminResidentSummary[] = [
  {
    id: 'mock-u1',
    name: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    unit: 'Block D · Unit 104',
    role: 'resident',
    complaintsFiled: 3,
    savedItems: 7,
    lastActive: '2026-12-27T11:10:00Z',
  },
  {
    id: 'mock-u2',
    name: 'Rohan Nair',
    email: 'security.desk@example.com',
    unit: 'Main Gate Security',
    role: 'staff',
    complaintsFiled: 0,
    savedItems: 4,
    lastActive: '2026-12-26T08:40:00Z',
  },
  {
    id: 'mock-u3',
    name: 'Priya Menon',
    email: 'priya.menon@example.com',
    unit: 'Block B · Unit 302',
    role: 'resident',
    complaintsFiled: 2,
    savedItems: 9,
    lastActive: '2026-12-26T15:30:00Z',
  },
  {
    id: 'mock-u4',
    name: 'Manoj Kumar',
    email: 'maintenance.lead@example.com',
    unit: 'Facility Office',
    role: 'staff',
    complaintsFiled: 0,
    savedItems: 5,
    lastActive: '2026-12-25T17:15:00Z',
  },
  {
    id: 'mock-u5',
    name: 'Karthik Iyer',
    email: 'karthik.iyer@example.com',
    unit: 'Tower C · Unit 504',
    role: 'resident',
    complaintsFiled: 1,
    savedItems: 6,
    lastActive: '2026-12-24T20:05:00Z',
  },
];

export const ADMIN_COMMUNITY_METRICS = {
  avgFirstResponseHours: '4.6 hrs',
  activeResidentsThisWeek: 38,
  newSignupsThisWeek: 6,
} as const;
