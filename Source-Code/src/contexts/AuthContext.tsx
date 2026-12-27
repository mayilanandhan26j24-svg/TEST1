import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STORAGE_KEYS } from '@/config/constants';
import { authService, type UpdateProfilePayload } from '@/services/authService';
import type {
  AuthSession,
  LoginCredentials,
  RegisterPayload,
  User,
} from '@/types';
import { subscribeStorageKey } from '@/utils/storage';

export interface AuthContextValue {
  session: AuthSession | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<AuthSession>;
  register: (payload: RegisterPayload) => Promise<AuthSession>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<AuthSession>;
  logout: () => Promise<void>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() =>
    authService.getSession(),
  );

  // Keep auth state synchronized across tabs and components.
  useEffect(() => {
    return subscribeStorageKey(STORAGE_KEYS.authSession, () => {
      setSession(authService.getSession());
    });
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const nextSession = await authService.login(credentials);
    setSession(nextSession);
    return nextSession;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const nextSession = await authService.register(payload);
    setSession(nextSession);
    return nextSession;
  }, []);

  const updateProfile = useCallback(async (payload: UpdateProfilePayload) => {
    const nextSession = await authService.updateProfile(payload);
    setSession(nextSession);
    return nextSession;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isAuthenticated: Boolean(session?.user),
      login,
      register,
      updateProfile,
      logout,
    }),
    [login, logout, register, session, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
