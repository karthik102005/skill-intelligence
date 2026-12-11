import { describe, expect, it, vi } from 'vitest';
import { ApiClientError, createApiClient, formatDurationMinutes, getProficiencyLabel } from '../src/index';

describe('shared helpers', () => {
  it('formats duration minutes accurately', () => {
    expect(formatDurationMinutes(45)).toBe('45m');
    expect(formatDurationMinutes(120)).toBe('2h');
    expect(formatDurationMinutes(195)).toBe('3h 15m');
  });

  it('maps proficiency levels to labels', () => {
    expect(getProficiencyLabel(1)).toBe('Awareness');
    expect(getProficiencyLabel(4)).toBe('Proficient');
    expect(getProficiencyLabel(5)).toBe('Advanced');
  });

  it('sends bearer and csrf headers and surfaces structured ApiClientError', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ code: 'UNAUTHORIZED', message: 'Authentication is required.', fieldErrors: {} }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const client = createApiClient({
      baseUrl: 'http://localhost:8080',
      clientType: 'MOBILE',
      getToken: () => 'test-token',
      getCsrfToken: () => 'csrf-123',
    });

    await expect(client.post('/api/v1/profile', { fullName: 'Test' })).rejects.toBeInstanceOf(ApiClientError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    const headers = init.headers as Headers;
    expect(headers.get('Authorization')).toBe('Bearer test-token');
    expect(headers.get('X-Client-Type')).toBe('MOBILE');
    expect(headers.get('X-XSRF-TOKEN')).toBe('csrf-123');

    vi.unstubAllGlobals();
  });
});
