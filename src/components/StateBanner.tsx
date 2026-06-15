import { StyleSheet, Text, View } from "react-native";

import { colors, spacing } from "../styles";

interface StateBannerProps {
  title: string;
  message: string;
  tone?: "info" | "success" | "error";
}

export function StateBanner({ title, message, tone = "info" }: StateBannerProps): JSX.Element {
  const borderColor = tone === "error" ? colors.danger : tone === "success" ? colors.success : colors.primary;

  return (
    <View style={[styles.container, { borderLeftColor: borderColor }]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderRadius: 8,
    borderWidth: 1,
    padding: spacing.md
  },
  message: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.xs
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700"
  }
});
