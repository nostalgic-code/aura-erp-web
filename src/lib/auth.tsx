"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Role, SessionUser } from "@/lib/types";

const STORAGE_KEY = "aura-erp-session";
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function writeSession(user: SessionUser | null) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
  emit();
}

type AuthContextValue = {
  user: SessionUser | null;
  ready: boolean;
  signIn: (input: { name?: string; email: string; role: Role }) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(subscribe, readSession, () => null);
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const signIn = useCallback((input: { name?: string; email: string; role: Role }) => {
    writeSession({
      id: input.role === "client" ? "session-client" : "session-staff",
      name: input.name?.trim() || (input.role === "client" ? "Thandi Botha" : "Alex Rivera"),
      email:
        input.email.trim() ||
        (input.role === "client" ? "thandi@oakandco.example" : "alex@aura.example"),
      role: input.role,
    });
  }, []);

  const signOut = useCallback(() => {
    writeSession(null);
  }, []);

  const value = useMemo(
    () => ({ user, ready, signIn, signOut }),
    [user, ready, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
