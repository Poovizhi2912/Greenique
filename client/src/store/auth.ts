import type { AuthUser } from "@/api/auth";
import { create } from "zustand";

interface AuthState {
  user: AuthUser | null;
  isLoggedIn: boolean;
  authReady: boolean;
  setUser: (user: AuthUser | null) => void;
  setAuthReady: (value: boolean) => void;
}

export const useLoginState = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  authReady: false,
  setUser: (user) => set({ user, isLoggedIn: Boolean(user) }),
  setAuthReady: (value) => set({ authReady: value }),
}));
