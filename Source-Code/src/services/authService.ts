import { env } from '@/config/env';
import { STORAGE_KEYS } from '@/config/constants';
import type {
  AuthSession,
  LoginCredentials,
  RegisterPayload,
  User,
} from '@/types';
import { evaluatePassword } from '@/utils/passwordValidation';
import { readStorage, removeStorage, writeStorage } from '@/utils/storage';
import { apiClient, setAuthTokenProvider } from './apiClient';

interface StoredLocalAccount {
  user: User;
  salt: string;
  passwordHash: string;
}

export interface UpdateProfilePayload {
  name: string;
  unitNumber?: string;
}

export interface AuthService {
  getSession(): AuthSession | null;
  login(credentials: LoginCredentials): Promise<AuthSession>;
  register(payload: RegisterPayload): Promise<AuthSession>;
  updateProfile(payload: UpdateProfilePayload): Promise<AuthSession>;
  logout(): Promise<void>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

setAuthTokenProvider(
  () => readStorage<AuthSession | null>(STORAGE_KEYS.authSession, null)?.accessToken ?? null,
);

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

async function hashPassword(password: string, salt: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(`${salt}:${password}`);
    const buffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  // Minimal fallback for non-secure contexts where SubtleCrypto is unavailable.
  return `fallback_${btoa(`${salt}:${password}`)}`;
}

function readLocalAccounts(): StoredLocalAccount[] {
  return readStorage<StoredLocalAccount[]>(STORAGE_KEYS.authUsers, []);
}

function writeLocalAccounts(accounts: StoredLocalAccount[]): void {
  writeStorage(STORAGE_KEYS.authUsers, accounts);
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export const authService: AuthService = {
  getSession() {
    return readStorage<AuthSession | null>(STORAGE_KEYS.authSession, null);
  },

  async login(credentials) {
    const email = normalizeEmail(credentials.email);
    const password = credentials.password;

    if (!EMAIL_REGEX.test(email)) {
      throw new Error('Please enter a valid email address.');
    }
    if (!password) {
      throw new Error('Please enter your password.');
    }

    if (!env.enableMockApi) {
      const session = await apiClient.post<AuthSession>('/auth/login', {
        email,
        password,
      });
      writeStorage(STORAGE_KEYS.authSession, session);
      return session;
    }

    const accounts = readLocalAccounts();
    const account = accounts.find((entry) => entry.user.email === email);
    if (!account) {
      throw new Error('Invalid email or password.');
    }

    const candidateHash = await hashPassword(password, account.salt);
    if (candidateHash !== account.passwordHash) {
      throw new Error('Invalid email or password.');
    }

    const session: AuthSession = {
      user: account.user,
      accessToken: generateId('local_tok'),
    };
    writeStorage(STORAGE_KEYS.authSession, session);
    return session;
  },

  async register(payload) {
    const name = payload.name.trim();
    const email = normalizeEmail(payload.email);
    const unitNumber = payload.unitNumber?.trim() || undefined;

    if (name.length < 2) {
      throw new Error('Please enter your full name (at least 2 characters).');
    }
    if (!EMAIL_REGEX.test(email)) {
      throw new Error('Please enter a valid email address.');
    }

    const passwordCheck = evaluatePassword(payload.password);
    if (!passwordCheck.isValid) {
      throw new Error(passwordCheck.errorMessage ?? 'Password does not meet requirements.');
    }

    if (!env.enableMockApi) {
      const session = await apiClient.post<AuthSession>('/auth/register', {
        name,
        email,
        password: payload.password,
        unitNumber,
      });
      writeStorage(STORAGE_KEYS.authSession, session);
      return session;
    }

    const accounts = readLocalAccounts();
    if (accounts.some((entry) => entry.user.email === email)) {
      throw new Error('An account with this email already exists.');
    }

    const salt = generateId('salt');
    const passwordHash = await hashPassword(payload.password, salt);
    const user: User = {
      id: generateId('usr'),
      name,
      email,
      role: 'resident',
      unitNumber,
      createdAt: new Date().toISOString(),
    };

    writeLocalAccounts([...accounts, { user, salt, passwordHash }]);

    const session: AuthSession = {
      user,
      accessToken: generateId('local_tok'),
    };
    writeStorage(STORAGE_KEYS.authSession, session);
    return session;
  },

  async updateProfile(payload) {
    const currentSession = this.getSession();
    if (!currentSession) {
      throw new Error('You must be signed in to update your profile.');
    }

    const name = payload.name.trim();
    const unitNumber = payload.unitNumber?.trim() || undefined;
    if (name.length < 2) {
      throw new Error('Name must be at least 2 characters.');
    }

    if (!env.enableMockApi) {
      const updatedUser = await apiClient.patch<User>('/auth/profile', {
        name,
        unitNumber,
      });
      const updatedSession: AuthSession = { ...currentSession, user: updatedUser };
      writeStorage(STORAGE_KEYS.authSession, updatedSession);
      return updatedSession;
    }

    const updatedUser: User = {
      ...currentSession.user,
      name,
      unitNumber,
    };

    const accounts = readLocalAccounts().map((entry) =>
      entry.user.id === updatedUser.id ? { ...entry, user: updatedUser } : entry,
    );
    writeLocalAccounts(accounts);

    const updatedSession: AuthSession = { ...currentSession, user: updatedUser };
    writeStorage(STORAGE_KEYS.authSession, updatedSession);
    return updatedSession;
  },

  async logout() {
    if (!env.enableMockApi) {
      await apiClient.post<void>('/auth/logout').catch(() => undefined);
    }
    removeStorage(STORAGE_KEYS.authSession);
  },
};
