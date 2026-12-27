import type { ID, ISODateString } from './common';
import type { ComplaintCategory, ComplaintPriority } from './complaint';

export type TrackingStatus =
  | 'draft'
  | 'submitted'
  | 'acknowledged'
  | 'in_progress'
  | 'resolved'
  | 'closed';

export interface TrackingComment {
  id: ID;
  author: string;
  role: 'resident' | 'staff' | 'system';
  body: string;
  createdAt: ISODateString;
}

export interface TrackedComplaint {
  id: ID;
  title: string;
  category: ComplaintCategory;
  urgency: ComplaintPriority;
  location: string;
  status: TrackingStatus;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  assignedTo?: string;
  comments: readonly TrackingComment[];
  nextAction: string;
  isUserSubmitted?: boolean;
}

export interface TrackingOverride {
  status?: TrackingStatus;
  updatedAt?: ISODateString;
  comments?: TrackingComment[];
}
