import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADII, SPACING } from '../theme/tokens';

export function ScreenContainer({
  children,
  scroll = true,
  keyboardAware = false,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  keyboardAware?: boolean;
}) {
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 360 ? SPACING.md : SPACING.lg;

  const content = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, { paddingHorizontal: horizontalPadding }]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flexOne, { paddingHorizontal: horizontalPadding }]}>{children}</View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.flexOne}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  accessibilityLabel,
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      style={({ pressed }) => [
        styles.primaryBtn,
        isDisabled && styles.disabledBtn,
        pressed && !isDisabled && styles.pressedBtn,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <Text style={styles.primaryBtnText}>{title}</Text>
      )}
    </Pressable>
  );
}

export function SecondaryButton({
  title,
  onPress,
  disabled = false,
  accessibilityLabel,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      style={({ pressed }) => [
        styles.secondaryBtn,
        disabled && styles.disabledBtn,
        pressed && !disabled && { backgroundColor: COLORS.lavender },
      ]}
    >
      <Text style={styles.secondaryBtnText}>{title}</Text>
    </Pressable>
  );
}

export function Badge({
  label,
  tone = 'primary',
}: {
  label: string;
  tone?: 'primary' | 'success' | 'warning' | 'neutral';
}) {
  const palette = {
    primary: { bg: COLORS.lavender, fg: COLORS.navy },
    success: { bg: COLORS.successContainer, fg: COLORS.successText },
    warning: { bg: COLORS.warningContainer, fg: COLORS.warningText },
    neutral: { bg: COLORS.surfaceLow, fg: COLORS.text },
  }[tone];

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.badgeText, { color: palette.fg }]}>{label}</Text>
    </View>
  );
}

export function ProgressBar({ value, target }: { value: number; target?: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <View style={styles.progressTrack} accessibilityRole="progressbar" accessibilityValue={{ now: clamped, min: 0, max: 100 }}>
      {target !== undefined && (
        <View style={[styles.progressTarget, { width: `${Math.max(0, Math.min(100, target))}%` }]} />
      )}
      <View style={[styles.progressFill, { width: `${clamped}%` }]} />
    </View>
  );
}

export function InputField({
  label,
  error,
  ...props
}: TextInputProps & { label: string; error?: string }) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={COLORS.muted}
        accessibilityLabel={label}
        style={[styles.input, error ? styles.inputError : undefined]}
        {...props}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

export function Banner({
  tone = 'info',
  message,
}: {
  tone?: 'info' | 'success' | 'warning' | 'error';
  message: string;
}) {
  const palette = {
    info: { bg: COLORS.lavender, fg: COLORS.navy, border: COLORS.indigo },
    success: { bg: COLORS.successContainer, fg: COLORS.successText, border: COLORS.success },
    warning: { bg: COLORS.warningContainer, fg: COLORS.warningText, border: COLORS.warning },
    error: { bg: COLORS.dangerContainer, fg: COLORS.danger, border: COLORS.danger },
  }[tone];

  return (
    <View
      style={[styles.banner, { backgroundColor: palette.bg, borderColor: palette.border }]}
      accessibilityRole="alert"
    >
      <Text style={[styles.bannerText, { color: palette.fg }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  flexOne: { flex: 1 },
  scrollContent: { paddingVertical: SPACING.lg, gap: SPACING.md },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  primaryBtn: {
    minHeight: 48,
    borderRadius: RADII.md,
    backgroundColor: COLORS.indigo,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryBtn: {
    minHeight: 48,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
  },
  secondaryBtnText: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '600',
  },
  disabledBtn: { opacity: 0.55 },
  pressedBtn: { backgroundColor: COLORS.blue },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },
  badgeText: { fontSize: 12, fontWeight: '700' },
  progressTrack: {
    height: 8,
    borderRadius: RADII.full,
    backgroundColor: COLORS.border,
    overflow: 'hidden',
    position: 'relative',
  },
  progressTarget: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#CBD5E1',
  },
  progressFill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: COLORS.indigo,
    borderRadius: RADII.full,
  },
  inputGroup: { gap: 6 },
  inputLabel: { fontSize: 13, fontWeight: '700', color: COLORS.navy },
  input: {
    minHeight: 48,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.text,
  },
  inputError: { borderColor: COLORS.danger },
  errorText: { fontSize: 12, color: COLORS.danger, fontWeight: '600' },
  banner: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 12,
  },
  bannerText: { fontSize: 13, lineHeight: 19, fontWeight: '500' },
});
