import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Banner, Badge, Card, InputField, PrimaryButton, ScreenContainer, SecondaryButton } from '../components/ui';
import { useMobileAuth } from '../context/AuthContext';
import { DEFAULT_ANDROID_API_BASE_URL, getActiveApiBaseUrl, setActiveApiBaseUrl } from '../lib/api';
import { saveApiBaseUrl } from '../storage/secureTokenStore';
import type { RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export function SettingsScreen({ navigation }: Props) {
  const { user, health, refreshHealth, logout } = useMobileAuth();
  const [urlInput, setUrlInput] = useState(getActiveApiBaseUrl());
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSaveAndTest = async () => {
    setChecking(true);
    setFeedback(null);
    setActiveApiBaseUrl(urlInput);
    await saveApiBaseUrl(urlInput);
    const res = await refreshHealth();
    setChecking(false);
    setFeedback(
      res
        ? `Connected: ${res.status} (DB: ${res.database}, AI: ${res.aiProvider})`
        : 'Unable to reach backend at this URL. For Android Emulator use http://10.0.2.2:8080; for physical devices use your host LAN IP.',
    );
  };

  const handleLogout = async () => {
    await logout();
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  };

  return (
    <ScreenContainer keyboardAware>
      <Card>
        <Badge
          label={health ? `Backend ${health.status}` : 'Backend Unreachable'}
          tone={health?.status === 'UP' ? 'success' : 'warning'}
        />
        <Text style={styles.title}>Backend Connection</Text>
        <Text style={styles.body}>
          Android Emulator maps host localhost to http://10.0.2.2:8080 (the current default: {DEFAULT_ANDROID_API_BASE_URL}). Physical Android phones cannot use localhost; enter a backend URL reachable from that device. No physical-device LAN address is assumed.
        </Text>
        {feedback ? <Banner tone={health ? 'success' : 'warning'} message={feedback} /> : null}
        <InputField
          label="API Base URL"
          value={urlInput}
          onChangeText={setUrlInput}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <PrimaryButton title="Save & Test Health" onPress={handleSaveAndTest} loading={checking} />
      </Card>

      {user ? (
        <Card>
          <Text style={styles.title}>Signed-in Session</Text>
          <Text style={styles.body}>
            {user.fullName} ({user.email}) • Role: {user.role}
          </Text>
          <SecondaryButton title="Sign Out" onPress={handleLogout} />
        </Card>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.navy },
  body: { fontSize: 13, lineHeight: 19, color: COLORS.muted },
});
