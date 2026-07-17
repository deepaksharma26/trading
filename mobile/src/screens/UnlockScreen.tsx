import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/auth/AuthProvider";
import { PrimaryButton, H1, Muted, Card } from "@/components/ui";
import { colors, spacing } from "@/theme";

export default function UnlockScreen() {
  const { unlock, signOut } = useAuth();
  const [busy, setBusy] = useState(false);

  useEffect(() => { unlock().catch(() => {}); }, [unlock]);

  const onUnlock = async () => {
    setBusy(true);
    try { await unlock(); } finally { setBusy(false); }
  };

  return (
    <View style={styles.wrap}>
      <Ionicons name="lock-closed-outline" size={72} color={colors.primary} />
      <H1 style={{ marginTop: spacing.lg }}>Locked</H1>
      <Muted>Use Face ID / fingerprint to unlock the terminal.</Muted>
      <Card style={{ width: "90%", marginTop: spacing.xl }}>
        <PrimaryButton label={busy ? "Unlocking…" : "Unlock"} onPress={onUnlock} disabled={busy} />
        <View style={{ height: spacing.sm }} />
        <PrimaryButton label="Sign out" tone="muted" onPress={signOut} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", padding: spacing.lg },
});
