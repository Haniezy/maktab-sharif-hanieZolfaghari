import { create } from "zustand";

import type { AuthState, AuthUser } from "@/types/auth";

const AUTH_TOKEN_KEY = "accessToken";
const AUTH_USER_KEY = "authUser";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  hasHydrated: false,

  setAuth: ({ user, token }) => {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));

    set({
      user,
      token,
      isAuthenticated: true,
      hasHydrated: true,
    });
  },

  clearAuth: () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);

    set({
      user: null,
      token: null,
      isAuthenticated: false,
      hasHydrated: true,
    });
  },

  hydrateAuth: () => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const userRaw = localStorage.getItem(AUTH_USER_KEY);

    if (!token || !userRaw) {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        hasHydrated: true,
      });
      return;
    }

    try {
      const user = JSON.parse(userRaw) as AuthUser;

      set({
        user,
        token,
        isAuthenticated: true,
        hasHydrated: true,
      });
    } catch {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);

      set({
        user: null,
        token: null,
        isAuthenticated: false,
        hasHydrated: true,
      });
    }
  },
}));