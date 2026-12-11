import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BRAND } from '@skill-intelligence/shared';
import { Badge, Card, PrimaryButton, ScreenContainer, SecondaryButton } from '../components/ui';
import { useMobileAuth } from '../context/AuthContext';
import { COLORS, SPACING } from '../theme/tokens';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { user } = useMobileAuth();
  return (
    <ScreenContainer>
      <View style={styles.hero}>
        <Badge label="AI-POWERED PROFESSIONAL DEVELOPMENT" />
        <Text style={styles.title}>{BRAND.name}</Text>
        <Text style={styles.headline}>Build the Skills. Shape the Future.</Text>
        <Text style={styles.subtitle}>
          Discover your strengths, identify competency gaps, and follow a personalized learning journey designed for India's Official Statistical System.
        </Text>
      </View>

      <Card>
        <Text style={styles.cardTitle}>Learner Mobile Companion</Text>
        <Text style={styles.cardBody}>
          Assess competencies, inspect gap explanations, track courses, and take published quizzes on Android. Admin/trainer authoring stays web-first.
        </Text>
      </Card>

      <View style={styles.actions}>
        {user
          ? <PrimaryButton title="Continue to dashboard" onPress={() => navigation.navigate('Dashboard')} />
          : <PrimaryButton title="Sign In or Register" onPress={() => navigation.navigate('Auth')} />}
        <SecondaryButton
          title="Connection & Settings"
          onPress={() => navigation.navigate('Settings')}
        />
      </View>

      <Text style={styles.promise}>{BRAND.promise}</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { gap: SPACING.sm, paddingTop: SPACING.md },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.indigo },
  headline: { fontSize: 30, lineHeight: 36, fontWeight: '800', color: COLORS.navy },
  subtitle: { fontSize: 15, lineHeight: 22, color: COLORS.muted },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.navy },
  cardBody: { fontSize: 14, lineHeight: 20, color: COLORS.muted },
  actions: { gap: SPACING.sm, marginTop: SPACING.sm },
  promise: { fontSize: 12, textAlign: 'center', color: COLORS.muted, marginTop: SPACING.md },
});
