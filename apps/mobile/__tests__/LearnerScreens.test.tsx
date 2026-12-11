import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../src/navigation/types';
import { AssessmentRunScreen } from '../src/screens/LearnerScreens';

jest.mock('expo-secure-store', () => ({
  setItemAsync: jest.fn(),
  getItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe('AssessmentRunScreen', () => {
  afterEach(() => jest.restoreAllMocks());

  it('submits only selected answer indices and keeps answer keys hidden before submission', async () => {
    const fetchMock = jest.fn(async (_url: RequestInfo | URL, init?: RequestInit): Promise<Response> => new Response(
      init?.method === 'POST'
        ? JSON.stringify({ attemptId: 55 })
        : JSON.stringify({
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
          }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    ));
    jest.spyOn(globalThis, 'fetch').mockImplementation(fetchMock);
    const navigation = { replace: jest.fn() };
    const props = {
      route: { key: 'assessment', name: 'AssessmentRun', params: { assessmentId: '17' } },
      navigation,
    } as unknown as NativeStackScreenProps<RootStackParamList, 'AssessmentRun'>;

    render(<AssessmentRunScreen {...props} />);

    expect(await screen.findByText('What should be defined first?')).toBeTruthy();
    expect(screen.queryByText(/correct answer/i)).toBeNull();
    fireEvent.press(screen.getByRole('radio', { name: /Research objective/i }));
    fireEvent.press(screen.getByRole('button', { name: 'Submit assessment' }));

    await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('AssessmentResult', { attemptId: '55' }));
    const post = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST');
    expect(post?.[1]?.body).toBe(JSON.stringify({ answers: [{ questionId: 31, selectedOptionIndex: 0 }] }));
  });
});
