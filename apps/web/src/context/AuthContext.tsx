import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AuthResponse,
  HealthResponse,
  LoginRequest,
  ProfileDto,
  RegisterRequest,
  UpdateProfileRequest,
  UserSummary,
} from '@skill-intelligence/contracts';
import { api, ensureCsrfCookie } from '../lib/api';

interface AuthContextValue {
  user: UserSummary | null;
  profile: ProfileDto | null;
  health: HealthResponse | null;
  loading: boolean;
  refreshHealth: () => Promise<void>;
  refreshSession: () => Promise<void>;
  login: (req: LoginRequest) => Promise<UserSummary>;
  loginWithGoogle: (idToken: string) => Promise<UserSummary>;
  register: (req: RegisterRequest) => Promise<UserSummary>;
  logout: () => Promise<void>;
  saveProfile: (req: UpdateProfileRequest) => Promise<ProfileDto>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSummary | null>(null);
  const [profile, setProfile] = useState<ProfileDto | null>(null);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshHealth = useCallback(async () => {
    try {
      const h = await api.get<HealthResponse>('/api/v1/health');
      setHealth(h);
    } catch {
      setHealth(null);
    }
  }, []);

  const loadProfile = useCallback(async () => {
    try {
      const p = await api.get<ProfileDto>('/api/v1/profile');
      setProfile(p);
    } catch {
      setProfile(null);
    }
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      await ensureCsrfCookie();
      const me = await api.get<UserSummary>('/api/v1/auth/me');
      setUser(me);
      await loadProfile();
    } catch {
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [loadProfile]);

  useEffect(() => {
    refreshHealth();
    refreshSession();
  }, [refreshHealth, refreshSession]);

  const login = useCallback(
    async (req: LoginRequest) => {
      const res = await api.post<AuthResponse>('/api/v1/auth/login', req);
      await ensureCsrfCookie();
      setUser(res.user);
      await loadProfile();
      return res.user;
    },
    [loadProfile],
  );

  const loginWithGoogle = useCallback(
    async (idToken: string) => {
      const res = await api.post<AuthResponse>('/api/v1/auth/google', { idToken });
      await ensureCsrfCookie();
      setUser(res.user);
      await loadProfile();
      return res.user;
    },
    [loadProfile],
  );

  const register = useCallback(
    async (req: RegisterRequest) => {
      const res = await api.post<AuthResponse>('/api/v1/auth/register', req);
      await ensureCsrfCookie();
      setUser(res.user);
      await loadProfile();
      return res.user;
    },
    [loadProfile],
  );

  const logout = useCallback(async () => {
    try {
      await api.post('/api/v1/auth/logout');
    } finally {
      setUser(null);
      setProfile(null);
    }
  }, []);

  const saveProfile = useCallback(async (req: UpdateProfileRequest) => {
    const updated = await api.put<ProfileDto>('/api/v1/profile', req);
    setProfile(updated);
    return updated;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        health,
        loading,
        refreshHealth,
        refreshSession,
        login,
        loginWithGoogle,
        register,
        logout,
        saveProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
