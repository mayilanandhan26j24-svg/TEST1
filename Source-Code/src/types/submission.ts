import type { ID, ISODateString } from './common';
import type { ComplaintCategory, ComplaintPriority } from './complaint';

export interface AttachmentMeta {
  name: string;
  sizeBytes: number;
  type: string;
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
