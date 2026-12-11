import type { ApiErrorResponse } from '@skill-intelligence/contracts';

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors: Record<string, string>;

  constructor(status: number, code: string, message: string, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export interface ApiClientConfig {
  baseUrl: string;
  useCredentials?: boolean;
  clientType?: 'WEB' | 'MOBILE';
  getToken?: () => Promise<string | null> | string | null;
  getCsrfToken?: () => string | null;
  timeoutMs?: number;
}

export function createApiClient(config: ApiClientConfig) {
  const normalizedBase = config.baseUrl.replace(/\/+$/, '');
  const timeoutMs = config.timeoutMs ?? 15000;

  async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const headers = new Headers(init.headers);
      if (config.clientType) {
        headers.set('X-Client-Type', config.clientType);
      }
      if (!(init.body instanceof FormData) && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      if (config.getToken) {
        const token = await config.getToken();
        if (token) {
          headers.set('Authorization', `Bearer ${token}`);
        }
      }
      const method = (init.method || 'GET').toUpperCase();
      if (config.getCsrfToken && !['GET', 'HEAD', 'OPTIONS'].includes(method)) {
        const csrf = config.getCsrfToken();
        if (csrf) {
          headers.set('X-XSRF-TOKEN', csrf);
        }
      }

      const response = await fetch(`${normalizedBase}${path}`, {
        ...init,
        headers,
        credentials: config.useCredentials ? 'include' : 'omit',
        signal: init.signal ?? controller.signal,
      });

      if (response.status === 204) {
        return undefined as T;
      }

      const text = await response.text();
      const parsed = text ? JSON.parse(text) : null;

      if (!response.ok) {
        const err = (parsed || {}) as Partial<ApiErrorResponse>;
        throw new ApiClientError(
          response.status,
          err.code || 'HTTP_ERROR',
          err.message || `Request failed with status ${response.status}`,
          err.fieldErrors || {},
        );
      }

      return parsed as T;
    } catch (error) {
      if (error instanceof ApiClientError) {
        throw error;
      }
      if (error instanceof Error && error.name === 'AbortError') {
        throw new ApiClientError(408, 'TIMEOUT', 'Request timed out. Please check your connection and try again.');
      }
      throw new ApiClientError(0, 'NETWORK_ERROR', 'Unable to reach the Skill Intelligence backend.');
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    get: <T>(path: string) => request<T>(path, { method: 'GET' }),
    post: <T>(path: string, body?: unknown) =>
      request<T>(path, { method: 'POST', body: body === undefined ? undefined : JSON.stringify(body) }),
    put: <T>(path: string, body?: unknown) =>
      request<T>(path, { method: 'PUT', body: body === undefined ? undefined : JSON.stringify(body) }),
    patch: <T>(path: string, body?: unknown) =>
      request<T>(path, { method: 'PATCH', body: body === undefined ? undefined : JSON.stringify(body) }),
    delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
    upload: <T>(path: string, formData: FormData) =>
      request<T>(path, { method: 'POST', body: formData }),
  };
}
