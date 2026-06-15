import { StyleSheet, Text, View } from "react-native";

import { colors, spacing } from "../styles";

interface MetricCardProps {
  label: string;
  value: string;
  helper: string;
  tone?: "default" | "warning" | "danger";
}

export function MetricCard({ label, value, helper, tone = "default" }: MetricCardProps): JSX.Element {
  const toneColor = tone === "danger" ? colors.danger : tone === "warning" ? colors.accent : colors.primary;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: toneColor }]}>{value}</Text>
      <Text style={styles.helper}>{helper}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    minWidth: 148,
    padding: spacing.md
  },
  helper: {
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.xs
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600"
  },
  value: {
    fontSize: 30,
    fontWeight: "800",
    marginTop: spacing.sm
  }
});
