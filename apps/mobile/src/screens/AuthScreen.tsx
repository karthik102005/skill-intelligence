import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LoginSchema, RegisterSchema } from '@skill-intelligence/validation';
import { ApiClientError } from '@skill-intelligence/shared';
import { Banner, Card, InputField, PrimaryButton, ScreenContainer, SecondaryButton } from '../components/ui';
import { useMobileAuth } from '../context/AuthContext';
import { loadGoogleSignIn } from '../lib/googleSignIn';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, RADII, SPACING } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

let configuredGoogleClientId: string | null = null;

export function AuthScreen({ navigation }: Props) {
  const { login, loginWithGoogle, register } = useMobileAuth();
  const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
  const googleIosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    if (mode === 'login') {
      const parsed = LoginSchema.safeParse({ email, password });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message || 'Check your credentials.');
        return;
      }
      setLoading(true);
      try {
        await login(parsed.data);
        navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : 'Unable to sign in.');
      } finally {
        setLoading(false);
      }
    } else {
      const parsed = RegisterSchema.safeParse({
        fullName,
        email,
        password,
        department: department || undefined,
      });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message || 'Check your registration details.');
        return;
      }
      setLoading(true);
      try {
        await register(parsed.data);
        navigation.reset({ index: 0, routes: [{ name: 'Profile' }] });
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : 'Unable to create account.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    if (!googleWebClientId) return;

    setError(null);
    setLoading(true);
    try {
      const googleSignIn = await loadGoogleSignIn();
      if (configuredGoogleClientId !== googleWebClientId) {
        googleSignIn.GoogleOneTapSignIn.configure({
          webClientId: googleWebClientId,
          iosClientId: googleIosClientId,
        });
        configuredGoogleClientId = googleWebClientId;
      }

      await googleSignIn.GoogleOneTapSignIn.checkPlayServices();
      let response = await googleSignIn.GoogleOneTapSignIn.signIn();
      if (googleSignIn.isNoSavedCredentialFoundResponse(response)) {
        response = await googleSignIn.GoogleOneTapSignIn.createAccount();
      }
      if (googleSignIn.isNoSavedCredentialFoundResponse(response)) {
        response = await googleSignIn.GoogleOneTapSignIn.presentExplicitSignIn();
      }
      if (googleSignIn.isCancelledResponse(response)) return;
      if (!googleSignIn.isSuccessResponse(response) || !response.data.idToken) {
        throw new Error('Google did not return a verified identity token.');
      }

      await loginWithGoogle(response.data.idToken);
      navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Unable to sign in with Google.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer keyboardAware>
      <View style={styles.tabs}>
        <Pressable
          onPress={() => { setMode('login'); setError(null); }}
          accessibilityRole="tab"
          accessibilityState={{ selected: mode === 'login' }}
          style={[styles.tab, mode === 'login' && styles.tabActive]}
        >
          <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>Sign In</Text>
        </Pressable>
        <Pressable
          onPress={() => { setMode('register'); setError(null); }}
          accessibilityRole="tab"
          accessibilityState={{ selected: mode === 'register' }}
          style={[styles.tab, mode === 'register' && styles.tabActive]}
        >
          <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>Register</Text>
        </Pressable>
      </View>

      <Card>
        <Text style={styles.heading}>
          {mode === 'login' ? 'Sign in to Skill Intelligence' : 'Create Learner Account'}
        </Text>
        <Text style={styles.sub}>
          {mode === 'login'
            ? 'After sign-in, your session token is stored securely on this device.'
            : 'Public registration creates a learner account.'}
        </Text>

        {error ? <Banner tone="error" message={error} /> : null}

        {mode === 'login' && (
          <>
            {googleWebClientId ? (
              <SecondaryButton
                title={loading ? 'Signing in with Google...' : 'Continue with Google'}
                onPress={handleGoogleSignIn}
                disabled={loading}
              />
            ) : (
              <Text style={styles.googleUnavailable}>
                Google sign-in is unavailable until a client ID is configured.
              </Text>
            )}
            <Text style={styles.separator}>or use your email and password</Text>
          </>
        )}

        {mode === 'register' && (
          <InputField
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Ananya Sharma"
          />
        )}
        <InputField
          label="Official Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="name@department.gov.in"
        />
        <View style={styles.passwordRow}>
          <View style={styles.passwordInput}>
            <InputField
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholder={mode === 'register' ? 'Minimum 8 characters' : 'Enter password'}
            />
          </View>
          <Pressable
            onPress={() => setShowPassword((visible) => !visible)}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            style={styles.passwordToggle}
          >
            <Text style={styles.passwordToggleText}>{showPassword ? 'Hide' : 'Show'}</Text>
          </Pressable>
        </View>
        {mode === 'register' && (
          <InputField
            label="Department (optional)"
            value={department}
            onChangeText={setDepartment}
            placeholder="National Sample Survey"
          />
        )}

        <PrimaryButton
          title={mode === 'login' ? 'Sign In' : 'Create Account'}
          onPress={handleSubmit}
          loading={loading}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceLow,
    borderRadius: RADII.md,
    padding: 4,
    gap: 4,
  },
  tab: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: RADII.sm },
  tabActive: { backgroundColor: COLORS.surface },
  tabText: { fontSize: 14, fontWeight: '600', color: COLORS.muted },
  tabTextActive: { color: COLORS.navy, fontWeight: '700' },
  heading: { fontSize: 20, fontWeight: '800', color: COLORS.navy },
  sub: { fontSize: 13, color: COLORS.muted, marginBottom: SPACING.xs },
  googleUnavailable: { color: COLORS.muted, fontSize: 13, textAlign: 'center' },
  separator: { color: COLORS.muted, fontSize: 12, textAlign: 'center' },
  passwordRow: { flexDirection: 'row', alignItems: 'flex-end', gap: SPACING.xs },
  passwordInput: { flex: 1 },
  passwordToggle: { minHeight: 48, justifyContent: 'center', paddingHorizontal: SPACING.sm },
  passwordToggleText: { color: COLORS.indigo, fontSize: 14, fontWeight: '700' },
});
