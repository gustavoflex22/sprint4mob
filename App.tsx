import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { AppNavigator } from "./src/navigation/AppNavigator";
import { AuthSession, restoreSession } from "./src/services/authService";
import { colors } from "./src/styles";

export default function App(): JSX.Element {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isBooting, setIsBooting] = useState<boolean>(true);

  useEffect(() => {
    async function boot(): Promise<void> {
      const restoredSession = await restoreSession();
      setSession(restoredSession);
      setIsBooting(false);
    }

    void boot();
  }, []);

  if (isBooting) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <AppNavigator session={session} onSessionChange={setSession} />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  boot: {
    alignItems: "center",
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: "center"
  }
});
