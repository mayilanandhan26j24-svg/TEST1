import { env } from '@/config/env';
import { STORAGE_KEYS } from '@/config/constants';
import type { AuthSession, LoginCredentials, RegisterPayload } from '@/types';
import { readStorage, removeStorage, writeStorage } from '@/utils/storage';
import { apiClient, setAuthTokenProvider } from './apiClient';

export interface AuthService {
  getSession(): AuthSession | null;
  login(credentials: LoginCredentials): Promise<AuthSession>;
  register(payload: RegisterPayload): Promise<AuthSession>;
  logout(): Promise<void>;
}

setAuthTokenProvider(() => readStorage<AuthSession | null>(STORAGE_KEYS.authSession, null)?.accessToken ?? null);

export const authService: AuthService = {
  getSession() {
    return readStorage<AuthSession | null>(STORAGE_KEYS.authSession, null);
  },

  async login(credentials) {
    if (env.enableMockApi) {
      throw new Error('Authentication backend is not connected yet.');
    }
    const session = await apiClient.post<AuthSession>('/auth/login', credentials);
    writeStorage(STORAGE_KEYS.authSession, session);
    return session;
  },

  async register(payload) {
    if (env.enableMockApi) {
      throw new Error('Registration backend is not connected yet.');
    }
    const session = await apiClient.post<AuthSession>('/auth/register', payload);
    writeStorage(STORAGE_KEYS.authSession, session);
    return session;
  },

  async logout() {
    if (!env.enableMockApi) {
      await apiClient.post<void>('/auth/logout').catch(() => undefined);
    }
    removeStorage(STORAGE_KEYS.authSession);
  },
};
