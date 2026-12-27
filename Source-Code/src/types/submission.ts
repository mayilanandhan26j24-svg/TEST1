import type { ID, ISODateString } from './common';
import type { ComplaintCategory, ComplaintPriority } from './complaint';

export interface AttachmentMeta {
  name: string;
  sizeBytes: number;
  type: string;
}

export interface DraftComplaint {
  title: string;
  category: ComplaintCategory | '';
  description: string;
  location: string;
  urgency: ComplaintPriority | '';
  dateObserved: string;
  preferredResolution: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  confirmedAccurate: boolean;
  attachments: readonly AttachmentMeta[];
  updatedAt: ISODateString;
}

export interface SavedDraftRecord {
  referenceId: ID;
  title: string;
  category: ComplaintCategory;
  description: string;
  location: string;
  urgency: ComplaintPriority;
  savedAt: ISODateString;
}

export interface SubmittedComplaint {
  referenceId: ID;
  title: string;
  category: ComplaintCategory;
  description: string;
  location: string;
  urgency: ComplaintPriority;
  dateObserved: string;
  attachments: readonly AttachmentMeta[];
  preferredResolution: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  submittedAt: ISODateString;
}
