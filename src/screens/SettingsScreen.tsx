import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { StateBanner } from "../components/StateBanner";
import { AuthSession, signOut } from "../services/authService";
import { colors, spacing } from "../styles";

interface SettingsScreenProps {
  onSessionChange: (session: AuthSession | null) => void;
}

export function SettingsScreen({ onSessionChange }: SettingsScreenProps): JSX.Element {
  async function handleSignOut(): Promise<void> {
    await signOut();
    onSessionChange(null);
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.container}>
      <Text style={styles.title}>Configuracao Sprint 4</Text>

      <StateBanner
        title="Protocolo em tempo real"
        message="O app tenta conectar em ws://localhost:8080. Se o servidor nao estiver ativo, entra em simulacao local para demonstrar a UI reativa."
      />

      <StateBanner
        title="API nativa utilizada"
        message="Localizacao via expo-location, com solicitacao de permissao e tratamento de recusa. Compartilhamento nativo tambem esta disponivel na tela Ao vivo."
      />

      <StateBanner
        title="Seguranca"
        message="Sessao armazenada com expo-secure-store. Leituras historicas nao sensiveis ficam no AsyncStorage. Nao ha credenciais expostas no codigo."
        tone="success"
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Checklist da entrega</Text>
        <Text style={styles.item}>WebSocket com eventos emitidos e recebidos</Text>
        <Text style={styles.item}>IoT simulado com leituras de sensor</Text>
        <Text style={styles.item}>Estados vazio, loading, erro e sucesso</Text>
        <Text style={styles.item}>README com configuracao e demonstracao</Text>
      </View>

      <Pressable onPress={() => void handleSignOut()} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Sair</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "900"
  },
  container: {
    backgroundColor: colors.background,
    flex: 1
  },
  content: {
    gap: spacing.md,
    padding: spacing.lg
  },
  item: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22
  },
  logoutButton: {
    alignItems: "center",
    backgroundColor: colors.danger,
    borderRadius: 8,
    justifyContent: "center",
    minHeight: 48
  },
  logoutText: {
    color: "#FFFFFF",
    fontWeight: "900"
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900"
  }
});
