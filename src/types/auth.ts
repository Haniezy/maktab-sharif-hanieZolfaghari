export type UserRole = "ADMIN" | "USER";

export interface AuthUser {
  _id?: string;
  id?: string;
  firstname?: string;
  lastname?: string;
  username: string;
  phoneNumber?: string;
  address?: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  status: string;
  token: {
    accessToken: string;
    refreshToken?: string;
  };
  data: {
    user: AuthUser;
  };
}

export interface AuthState {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    hasHydrated: boolean;
    setAuth: (payload: { user: AuthUser; token: string }) => void;
    clearAuth: () => void;
    hydrateAuth: () => void;
  }