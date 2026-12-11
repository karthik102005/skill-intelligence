import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../src/App';

jest.mock('expo-secure-store', () => ({
  setItemAsync: jest.fn(),
  getItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe('Mobile App', () => {
  it('renders the Welcome screen', async () => {
    const { findByText } = render(<App />);
    expect(await findByText('Build the Skills. Shape the Future.')).toBeTruthy();
    expect(await findByText('Sign In or Register')).toBeTruthy();
  });
});
