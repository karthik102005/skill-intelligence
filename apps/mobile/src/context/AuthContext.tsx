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
import { getMobileApi, initApiBaseUrl } from '../lib/api';
import { clearAuthTokens, getAccessToken, saveAuthTokens } from '../storage/secureTokenStore';

interface MobileAuthContextValue {
  user: UserSummary | null;
  profile: ProfileDto | null;
  health: HealthResponse | null;
  initializing: boolean;
  refreshHealth: () => Promise<HealthResponse | null>;
  login: (req: LoginRequest) => Promise<UserSummary>;
  loginWithGoogle: (idToken: string) => Promise<UserSummary>;
  register: (req: RegisterRequest) => Promise<UserSummary>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  saveProfile: (req: UpdateProfileRequest) => Promise<ProfileDto>;
}

const MobileAuthContext = createContext<MobileAuthContextValue | null>(null);

export function MobileAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSummary | null>(null);
  const [profile, setProfile] = useState<ProfileDto | null>(null);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [initializing, setInitializing] = useState(true);

  const refreshHealth = useCallback(async () => {
    try {
      const h = await getMobileApi().get<HealthResponse>('/api/v1/health');
      setHealth(h);
      return h;
    } catch {
      setHealth(null);
      return null;
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const p = await getMobileApi().get<ProfileDto>('/api/v1/profile');
      setProfile(p);
    } catch {
      setProfile(null);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await initApiBaseUrl();
      await refreshHealth();
      const token = await getAccessToken();
      if (token) {
        try {
          const me = await getMobileApi().get<UserSummary>('/api/v1/auth/me');
          setUser(me);
          await refreshProfile();
        } catch {
          await clearAuthTokens();
          setUser(null);
        }
      }
      setInitializing(false);
    })();
  }, [refreshHealth, refreshProfile]);

  const login = useCallback(
    async (req: LoginRequest) => {
      const res = await getMobileApi().post<AuthResponse>('/api/v1/auth/login', req);
      if (res.accessToken) {
        await saveAuthTokens(res.accessToken);
      }
      setUser(res.user);
      await refreshProfile();
      return res.user;
    },
    [refreshProfile],
  );

  const loginWithGoogle = useCallback(
    async (idToken: string) => {
      const res = await getMobileApi().post<AuthResponse>('/api/v1/auth/google', { idToken });
      if (!res.accessToken) {
        throw new Error('The server did not return a mobile session token.');
      }
      await saveAuthTokens(res.accessToken);
      setUser(res.user);
      await refreshProfile();
      return res.user;
    },
    [refreshProfile],
  );

  const register = useCallback(
    async (req: RegisterRequest) => {
      const res = await getMobileApi().post<AuthResponse>('/api/v1/auth/register', req);
      if (res.accessToken) {
        await saveAuthTokens(res.accessToken);
      }
      setUser(res.user);
      await refreshProfile();
      return res.user;
    },
    [refreshProfile],
  );

  const logout = useCallback(async () => {
    try {
      await getMobileApi().post('/api/v1/auth/logout');
    } catch {
      // Clear local credentials even if offline.
    } finally {
      await clearAuthTokens();
      setUser(null);
      setProfile(null);
    }
  }, []);

  const saveProfile = useCallback(async (req: UpdateProfileRequest) => {
    const updated = await getMobileApi().put<ProfileDto>('/api/v1/profile', req);
    setProfile(updated);
    return updated;
  }, []);

  return (
    <MobileAuthContext.Provider
      value={{
        user,
        profile,
        health,
        initializing,
        refreshHealth,
        login,
        loginWithGoogle,
        register,
        logout,
        refreshProfile,
        saveProfile,
      }}
    >
      {children}
    </MobileAuthContext.Provider>
  );
}

export function useMobileAuth(): MobileAuthContextValue {
  const ctx = useContext(MobileAuthContext);
  if (!ctx) throw new Error('useMobileAuth must be used inside MobileAuthProvider');
  return ctx;
}
