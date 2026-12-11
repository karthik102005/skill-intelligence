import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Card, ScreenContainer } from '../components/ui';
import { COLORS } from '../theme/tokens';

export function PlaceholderLearnerScreen({ title, description }: { title: string; description: string }) {
  return (
    <ScreenContainer>
      <Card>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{description}</Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.navy },
  body: { fontSize: 14, lineHeight: 20, color: COLORS.muted },
});
