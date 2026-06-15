import * as SecureStore from "expo-secure-store";

import { UserProfile } from "../types/app";

const SESSION_KEY = "care_plus_secure_session";

export interface AuthSession {
  token: string;
  user: UserProfile;
}

export interface LoginForm {
  email: string;
  password: string;
}

export async function signIn(form: LoginForm): Promise<AuthSession> {
  const email = form.email.trim().toLowerCase();

  if (!email.includes("@")) {
    throw new Error("Informe um e-mail valido.");
  }

  if (form.password.trim().length < 6) {
    throw new Error("A senha precisa ter pelo menos 6 caracteres.");
  }

  const session: AuthSession = {
    token: `local-demo-token-${Date.now()}`,
    user: {
      id: "student-demo",
      name: "Equipe Care Plus",
      email
    }
  };

  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function restoreSession(): Promise<AuthSession | null> {
  const serializedSession = await SecureStore.getItemAsync(SESSION_KEY);
  if (serializedSession === null) {
    return null;
  }

  try {
    return JSON.parse(serializedSession) as AuthSession;
  } catch {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    return null;
  }
}

export async function signOut(): Promise<void> {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}
