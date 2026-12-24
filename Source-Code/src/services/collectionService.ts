import { STORAGE_KEYS, env } from '@/config';
import type {
  CreateCollectionPayload,
  ID,
  SavedCollection,
  UpdateCollectionPayload,
} from '@/types';
import { readStorage, writeStorage } from '@/utils/storage';
import { apiClient } from './apiClient';

export interface CollectionService {
  list(): Promise<SavedCollection[]>;
  getById(id: ID): Promise<SavedCollection | null>;
  create(payload: CreateCollectionPayload): Promise<SavedCollection>;
  update(id: ID, payload: UpdateCollectionPayload): Promise<SavedCollection>;
  addItem(collectionId: ID, itemId: ID): Promise<SavedCollection>;
  removeItem(collectionId: ID, itemId: ID): Promise<SavedCollection>;
  remove(id: ID): Promise<void>;
}

function readLocal(): SavedCollection[] {
  return readStorage<SavedCollection[]>(STORAGE_KEYS.savedCollections, []);
}

function writeLocal(collections: SavedCollection[]): void {
  writeStorage(STORAGE_KEYS.savedCollections, collections);
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `col_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const collectionService: CollectionService = {
  async list() {
    if (!env.enableMockApi) {
      return apiClient.get<SavedCollection[]>('/collections');
    }
    return readLocal();
  },

  async getById(id) {
    if (!env.enableMockApi) {
      return apiClient.get<SavedCollection>(`/collections/${id}`);
    }
    return readLocal().find((item) => item.id === id) ?? null;
  },

  async create(payload) {
    if (!env.enableMockApi) {
      return apiClient.post<SavedCollection>('/collections', payload);
    }
    const now = new Date().toISOString();
    const next: SavedCollection = {
      id: generateId(),
      name: payload.name,
      description: payload.description,
      itemIds: [],
      createdAt: now,
      updatedAt: now,
    };
    writeLocal([next, ...readLocal()]);
    return next;
  },

  async update(id, payload) {
    if (!env.enableMockApi) {
      return apiClient.patch<SavedCollection>(`/collections/${id}`, payload);
    }
    const list = readLocal();
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) throw new Error(`Collection "${id}" not found.`);

    const updated: SavedCollection = {
      ...list[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    list[index] = updated;
    writeLocal(list);
    return updated;
  },

  async addItem(collectionId, itemId) {
    if (!env.enableMockApi) {
      return apiClient.post<SavedCollection>(`/collections/${collectionId}/items`, { itemId });
    }
    const list = readLocal();
    const index = list.findIndex((item) => item.id === collectionId);
    if (index === -1) throw new Error(`Collection "${collectionId}" not found.`);

    const current = list[index];
    if (current.itemIds.includes(itemId)) return current;

    const updated: SavedCollection = {
      ...current,
      itemIds: [...current.itemIds, itemId],
      updatedAt: new Date().toISOString(),
    };
    list[index] = updated;
    writeLocal(list);
    return updated;
  },

  async removeItem(collectionId, itemId) {
    if (!env.enableMockApi) {
      return apiClient.delete<SavedCollection>(`/collections/${collectionId}/items/${itemId}`);
    }
    const list = readLocal();
    const index = list.findIndex((item) => item.id === collectionId);
    if (index === -1) throw new Error(`Collection "${collectionId}" not found.`);

    const updated: SavedCollection = {
      ...list[index],
      itemIds: list[index].itemIds.filter((id) => id !== itemId),
      updatedAt: new Date().toISOString(),
    };
    list[index] = updated;
    writeLocal(list);
    return updated;
  },

  async remove(id) {
    if (!env.enableMockApi) {
      await apiClient.delete<void>(`/collections/${id}`);
      return;
    }
    writeLocal(readLocal().filter((item) => item.id !== id));
  },
};
