import { createApiClient } from '@skill-intelligence/shared';
import { getAccessToken, getSavedApiBaseUrl } from '../storage/secureTokenStore';

export const DEFAULT_ANDROID_API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || 'http://10.0.2.2:8080';

let activeBaseUrl = DEFAULT_ANDROID_API_BASE_URL;

export async function initApiBaseUrl(): Promise<string> {
  const saved = await getSavedApiBaseUrl();
  if (saved && saved.trim()) {
    activeBaseUrl = saved.trim();
  }
  return activeBaseUrl;
}

export function setActiveApiBaseUrl(url: string): void {
  activeBaseUrl = url.trim().replace(/\/+$/, '') || DEFAULT_ANDROID_API_BASE_URL;
}

export function getActiveApiBaseUrl(): string {
  return activeBaseUrl;
}

export function getMobileApi() {
  return createApiClient({
    baseUrl: activeBaseUrl,
    useCredentials: false,
    clientType: 'MOBILE',
    getToken: getAccessToken,
  });
}
