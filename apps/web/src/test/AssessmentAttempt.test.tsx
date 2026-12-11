import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { AssessmentAttemptPage } from '../pages/ApiWorkspace';

const assessment = {
  id: 17,
  code: 'DIAGNOSTIC',
  title: 'Competency diagnostic',
  description: null,
  version: 1,
  questions: [{
    id: 31,
    competencyId: 5,
    competencyName: 'Survey Design',
    stem: 'What should be defined first?',
    options: ['Research objective', 'Report colour'],
    difficultyLevel: 2,
    displayOrder: 1,
  }],
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

function renderAttempt(fetchMock: ReturnType<typeof vi.fn>) {
  vi.stubGlobal('fetch', fetchMock);
  return render(
    <MemoryRouter initialEntries={['/app/assessments/17']}>
      <AuthProvider>
        <Routes>
          <Route path="/app/assessments/:id" element={<AssessmentAttemptPage />} />
          <Route path="/app/results/:attemptId" element={<p>Result route loaded</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe('AssessmentAttemptPage', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps answers private until submission and navigates to the result', async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(String(input), window.location.origin).pathname;
      if (path === '/api/v1/health') return jsonResponse({ status: 'UP', database: 'UP', aiProvider: 'NOT_CONFIGURED' });
      if (path === '/api/v1/auth/csrf') return jsonResponse({ token: 'csrf-token' });
      if (path === '/api/v1/auth/me') return jsonResponse({ code: 'UNAUTHORIZED', message: 'Authentication is required.' }, 401);
      if (path === '/api/v1/assessments/17') return jsonResponse(assessment);
      if (path === '/api/v1/assessments/17/attempts' && init?.method === 'POST') {
        return jsonResponse({ attemptId: 44, assessmentId: 17 });
      }
      return jsonResponse({ code: 'NOT_FOUND', message: 'Not found.' }, 404);
    });

    renderAttempt(fetchMock);

    expect(await screen.findByText('What should be defined first?')).toBeInTheDocument();
    expect(screen.queryByText(/Correct answer:/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Submit assessment/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/answer every question/i);

    fireEvent.click(screen.getByRole('radio', { name: 'Research objective' }));
    fireEvent.click(screen.getByRole('button', { name: /Submit assessment/i }));
    expect(await screen.findByText('Result route loaded')).toBeInTheDocument();

    const submitCall = fetchMock.mock.calls.find(([input]) => String(input).includes('/assessments/17/attempts'));
    expect(submitCall?.[1]?.body).toBe(JSON.stringify({ answers: [{ questionId: 31, selectedOptionIndex: 0 }] }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
  });
});
