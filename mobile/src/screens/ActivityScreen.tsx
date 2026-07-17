import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing } from "@/theme";

/** Placeholder — activity log will stream in from the backend audit endpoint. */
export default function ActivityScreen() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Activity</Text>
      <Text style={styles.hint}>Auto-exit events and trailing-SL updates will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  title: { color: colors.text, fontSize: 22, fontWeight: "700" },
  hint: { color: colors.textMuted, marginTop: spacing.sm },
});
