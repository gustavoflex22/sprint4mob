import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { AuthSession, signIn } from "../services/authService";
import { colors, spacing } from "../styles";

interface LoginScreenProps {
  onSessionChange: (session: AuthSession) => void;
}

export function LoginScreen({ onSessionChange }: LoginScreenProps): JSX.Element {
  const [email, setEmail] = useState<string>("aluno@careplus.com");
  const [password, setPassword] = useState<string>("sprint4");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function handleSubmit(): Promise<void> {
    setError(null);
    setIsLoading(true);

    try {
      const session = await signIn({ email, password });
      onSessionChange(session);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Falha no login.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
      <View style={styles.panel}>
        <Text style={styles.kicker}>Care Plus</Text>
        <Text style={styles.title}>Monitor preventivo</Text>
        <Text style={styles.subtitle}>Entre para acompanhar sinais em tempo real, contexto de localizacao e alertas IoT.</Text>

        <Text style={styles.label}>E-mail</Text>
        <TextInput autoCapitalize="none" keyboardType="email-address" onChangeText={setEmail} style={styles.input} value={email} />

        <Text style={styles.label}>Senha</Text>
        <TextInput onChangeText={setPassword} secureTextEntry style={styles.input} value={password} />

        {error !== null ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable disabled={isLoading} onPress={() => void handleSubmit()} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          {isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Entrar</Text>}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    height: 50,
    justifyContent: "center",
    marginTop: spacing.lg
  },
  buttonPressed: {
    backgroundColor: colors.primaryDark
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700"
  },
  container: {
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg
  },
  error: {
    color: colors.danger,
    marginTop: spacing.sm
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    height: 48,
    paddingHorizontal: spacing.md
  },
  kicker: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: spacing.xs,
    marginTop: spacing.md
  },
  panel: {
    gap: spacing.xs
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
    marginTop: spacing.sm
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900",
    marginTop: spacing.sm
  }
});
