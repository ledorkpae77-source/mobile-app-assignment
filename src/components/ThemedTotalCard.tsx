import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

type Props = {
  amount: string;
  label?: string;
};

export function ThemedTotalCard({ amount, label = 'Total Investment' }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.amount}>{amount}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.emoji}>🌱</Text>
        <Text style={styles.dollar}>$</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  left: { gap: theme.spacing.xs },
  label: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  amount: {
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: '700',
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceAlt,
    borderWidth: 2,
    borderColor: theme.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: { fontSize: 26 },
  dollar: {
    position: 'absolute',
    bottom: 6,
    right: 8,
    color: theme.colors.accent,
    fontWeight: '800',
    fontSize: 14,
  },
});