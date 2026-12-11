import { createApiClient } from '@skill-intelligence/shared';

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export const webApiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';

export const api = createApiClient({
  baseUrl: webApiBaseUrl,
  useCredentials: true,
  clientType: 'WEB',
  getCsrfToken: () => readCookie('XSRF-TOKEN'),
});

export async function ensureCsrfCookie(): Promise<void> {
  try {
    await api.get('/api/v1/auth/csrf');
  } catch {
    // Ignore when backend is offline; individual mutations will surface network errors.
  }
}
