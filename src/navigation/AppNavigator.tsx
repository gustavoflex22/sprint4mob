import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthSession } from "../services/authService";
import { colors } from "../styles";
import { LoginScreen } from "../screens/LoginScreen";
import { MonitorScreen } from "../screens/MonitorScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { HistoryScreen } from "../screens/HistoryScreen";

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Monitor: undefined;
  History: undefined;
  Settings: undefined;
};

interface AppNavigatorProps {
  session: AuthSession | null;
  onSessionChange: (session: AuthSession | null) => void;
}

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function MainTabs({ onSessionChange }: Pick<AppNavigatorProps, "onSessionChange">): JSX.Element {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted
      }}
    >
      <Tabs.Screen name="Monitor" component={MonitorScreen} options={{ title: "Ao vivo" }} />
      <Tabs.Screen name="History" component={HistoryScreen} options={{ title: "Historico" }} />
      <Tabs.Screen name="Settings" options={{ title: "Ajustes" }}>
        {() => <SettingsScreen onSessionChange={onSessionChange} />}
      </Tabs.Screen>
    </Tabs.Navigator>
  );
}

export function AppNavigator({ session, onSessionChange }: AppNavigatorProps): JSX.Element {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {session === null ? (
        <Stack.Screen name="Login">
          {() => <LoginScreen onSessionChange={onSessionChange} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Main">
          {() => <MainTabs onSessionChange={onSessionChange} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}
