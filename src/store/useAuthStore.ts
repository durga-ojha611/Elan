import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;       // backend returns _id mapped to id
  fullName: string; // backend returns fullName, not name
  email: string;
  role: 'customer' | 'admin';
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      login: (user, token) => set({ user, accessToken: token, isAuthenticated: true }),
      logout: () => set({ user: null, accessToken: null, isAuthenticated: false }),
    }),
    {
      name: 'elan-auth-storage',
    }
  )
);

