import type { ID, ISODateString } from './common';

export type UserRole = 'resident' | 'staff' | 'admin';

export interface User {
  id: ID;
  name: string;
  email: string;
  role: UserRole;
  unitNumber?: string;
  avatarUrl?: string;
  createdAt: ISODateString;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  expiresAt?: ISODateString;
}

export interface AuthState {
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  unitNumber?: string;
}
