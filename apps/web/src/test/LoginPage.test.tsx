import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';

vi.mock('@react-oauth/google', () => ({
  GoogleOAuthProvider: ({ children }: { children: React.ReactNode }) => React.createElement(React.Fragment, null, children),
  GoogleLogin: ({ onSuccess }: { onSuccess: (response: { credential?: string }) => void }) =>
    React.createElement('button', {
      type: 'button',
      onClick: () => onSuccess({ credential: 'verified-by-server-token' }),
    }, 'Continue with Google'),
}));

describe('LoginPage', () => {
  it('validates invalid email before submitting', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'UP', database: 'UP', aiProvider: 'NOT_CONFIGURED' }), { status: 200 })),
    );

    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>,
    );

    const emailInput = screen.getByLabelText(/Official Email/i);
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In to Workspace/i }));

    await waitFor(() => {
      expect(screen.getByText(/valid official email/i)).toBeInTheDocument();
    });
    vi.unstubAllGlobals();
  });

  it('associates the active tab and validation errors with their form controls', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'UP', database: 'UP', aiProvider: 'NOT_CONFIGURED' }), { status: 200 })),
    );

    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>,
    );

    const signInTab = screen.getByRole('tab', { name: 'Sign In' });
    expect(signInTab).toHaveAttribute('aria-controls', 'login-panel');
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'login-tab');

    const emailInput = screen.getByLabelText(/Official Email/i);
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In to Workspace/i }));

    await waitFor(() => {
      expect(emailInput).toHaveAttribute('aria-invalid', 'true');
      expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
      expect(screen.getByText(/valid official email/i)).toHaveAttribute('id', 'email-error');
    });
    vi.unstubAllGlobals();
  });

  it('sends the Google credential to the backend and loads the learner session', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', 'web-client-id');
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const path = new URL(String(input), window.location.origin).pathname;
      if (path === '/api/v1/health') {
        return new Response(JSON.stringify({ status: 'UP', database: 'UP', aiProvider: 'NOT_CONFIGURED' }), { status: 200 });
      }
      if (path === '/api/v1/auth/me') {
        return new Response(JSON.stringify({ code: 'UNAUTHORIZED' }), { status: 401 });
      }
      if (path === '/api/v1/auth/google') {
        return new Response(JSON.stringify({
          user: {
            id: 21,
            email: 'google.learner@example.gov.in',
            role: 'LEARNER',
            fullName: 'Google Learner',
            active: true,
          },
          accessToken: null,
          expiresAt: '2026-12-11T00:00:00Z',
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
    });
    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }));
    await waitFor(() => {
      const request = fetchMock.mock.calls.find(([input]) =>
        new URL(String(input), window.location.origin).pathname === '/api/v1/auth/google');
      expect(request).toBeDefined();
      expect(JSON.parse(String(request?.[1]?.body))).toEqual({ idToken: 'verified-by-server-token' });
    });
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });
});
