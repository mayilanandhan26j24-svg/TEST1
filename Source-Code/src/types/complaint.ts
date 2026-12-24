import type {
  COMPLAINT_CATEGORIES,
  COMPLAINT_PRIORITIES,
  COMPLAINT_STATUSES,
} from '@/config/constants';
import type { ID, ISODateString } from './common';

export type ComplaintCategory = (typeof COMPLAINT_CATEGORIES)[number];
export type ComplaintPriority = (typeof COMPLAINT_PRIORITIES)[number];
export type ComplaintStatus = (typeof COMPLAINT_STATUSES)[number];

export interface ComplaintExample {
  id: ID;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  location?: string;
  unitNumber?: string;
  tags: string[];
  reportedBy?: ID;
  isExample: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface ComplaintFilter {
  search?: string;
  category?: ComplaintCategory;
  priority?: ComplaintPriority;
  status?: ComplaintStatus;
  page?: number;
  pageSize?: number;
}

export interface CreateComplaintPayload {
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  location?: string;
  unitNumber?: string;
  tags?: string[];
}

export type UpdateComplaintPayload = Partial<
  CreateComplaintPayload & { status: ComplaintStatus }
>;
