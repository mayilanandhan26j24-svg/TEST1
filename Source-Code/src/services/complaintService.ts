import { DEFAULT_PAGE_SIZE, env } from '@/config';
import type {
  ComplaintExample,
  ComplaintFilter,
  CreateComplaintPayload,
  ID,
  PaginatedResponse,
  UpdateComplaintPayload,
} from '@/types';
import { apiClient } from './apiClient';

export interface ComplaintService {
  list(filter?: ComplaintFilter): Promise<PaginatedResponse<ComplaintExample>>;
  getById(id: ID): Promise<ComplaintExample | null>;
  create(payload: CreateComplaintPayload): Promise<ComplaintExample>;
  update(id: ID, payload: UpdateComplaintPayload): Promise<ComplaintExample>;
  remove(id: ID): Promise<void>;
}

export const complaintService: ComplaintService = {
  async list(filter = {}) {
    if (env.enableMockApi) {
      return {
        items: [],
        total: 0,
        page: filter.page ?? 1,
        pageSize: filter.pageSize ?? DEFAULT_PAGE_SIZE,
      };
    }

    return apiClient.get<PaginatedResponse<ComplaintExample>>('/complaints', {
      search: filter.search,
      category: filter.category,
      priority: filter.priority,
      status: filter.status,
      page: filter.page ?? 1,
      pageSize: filter.pageSize ?? DEFAULT_PAGE_SIZE,
    });
  },

  async getById(id) {
    if (env.enableMockApi) return null;
    return apiClient.get<ComplaintExample>(`/complaints/${id}`);
  },

  async create(payload) {
    if (env.enableMockApi) {
      throw new Error('Complaint API is not connected yet.');
    }
    return apiClient.post<ComplaintExample>('/complaints', payload);
  },

  async update(id, payload) {
    if (env.enableMockApi) {
      throw new Error('Complaint API is not connected yet.');
    }
    return apiClient.patch<ComplaintExample>(`/complaints/${id}`, payload);
  },

  async remove(id) {
    if (env.enableMockApi) {
      throw new Error('Complaint API is not connected yet.');
    }
    await apiClient.delete<void>(`/complaints/${id}`);
  },
};
