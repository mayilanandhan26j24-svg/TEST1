import type { ID, ISODateString } from './common';

export interface SavedCollection {
  id: ID;
  name: string;
  description?: string;
  itemIds: ID[];
  ownerId?: ID;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface CreateCollectionPayload {
  name: string;
  description?: string;
}

export interface UpdateCollectionPayload {
  name?: string;
  description?: string;
}
