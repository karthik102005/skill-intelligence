import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../src/navigation/types';
import { AuthScreen } from '../src/screens/AuthScreen';

const mockLoginWithGoogle = jest.fn();
const mockGoogleSignIn = jest.fn();

jest.mock('../src/context/AuthContext', () => ({
  useMobileAuth: () => ({
    login: jest.fn(),
    loginWithGoogle: mockLoginWithGoogle,
    register: jest.fn(),
  }),
}));

jest.mock('../src/lib/googleSignIn', () => ({
  loadGoogleSignIn: () => Promise.resolve({
    GoogleOneTapSignIn: {
      configure: jest.fn(),
      checkPlayServices: jest.fn(),
      signIn: mockGoogleSignIn,
      createAccount: jest.fn(),
      presentExplicitSignIn: jest.fn(),
    },
    isCancelledResponse: jest.fn(() => false),
    isNoSavedCredentialFoundResponse: jest.fn(() => false),
    isSuccessResponse: jest.fn((response) => response.type === 'success'),
  }),
}));

function renderAuthScreen() {
  const navigation = { reset: jest.fn() };
  const props = {
    navigation,
    route: { key: 'auth', name: 'Auth', params: undefined },
  } as unknown as NativeStackScreenProps<RootStackParamList, 'Auth'>;

  return { ...render(<AuthScreen {...props} />), navigation };
}

describe('AuthScreen', () => {
  const originalGoogleClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

  afterEach(() => {
    jest.clearAllMocks();
    if (originalGoogleClientId === undefined) {
      delete process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    } else {
      process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID = originalGoogleClientId;
    }
  });

  it('reveals and conceals the password using an accessible control', () => {
    const { getByLabelText, getByRole } = renderAuthScreen();
    const password = getByLabelText('Password');

    expect(password.props.secureTextEntry).toBe(true);
    fireEvent.press(getByRole('button', { name: 'Show password' }));
    expect(password.props.secureTextEntry).toBe(false);
    expect(getByRole('button', { name: 'Hide password' })).toBeTruthy();
  });

  it('sends the Google ID token to the API auth flow', async () => {
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID = 'web-client-id';
    mockGoogleSignIn.mockResolvedValue({
      type: 'success',
      data: { idToken: 'verified-by-server-token' },
    });

    const { navigation, getByRole } = renderAuthScreen();
    fireEvent.press(getByRole('button', { name: 'Continue with Google' }));

    await waitFor(() => expect(mockGoogleSignIn).toHaveBeenCalled());
    await waitFor(() => {
      expect(mockLoginWithGoogle).toHaveBeenCalledWith('verified-by-server-token');
      expect(navigation.reset).toHaveBeenCalledWith({
        index: 0,
        routes: [{ name: 'Dashboard' }],
      });
    });
  });
});
