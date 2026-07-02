import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

interface SessionState {
  guestSessionId: string | null;
  isRegistered: boolean;
  initializeGuestSession: () => void;
  ensureRegistered: () => Promise<void>;
  clearGuestSession: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      guestSessionId: null,
      isRegistered: false,

      initializeGuestSession: () => {
        if (!get().guestSessionId) {
          const id = uuidv4();
          set({ guestSessionId: id, isRegistered: false });
        }
      },

      /**
       * Registers the local UUID as a guest session in the backend DB.
       * Safe to call multiple times — idempotent on the backend.
       */
      ensureRegistered: async () => {
        const { guestSessionId, isRegistered } = get();
        if (!guestSessionId || isRegistered) return;

        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
          const res = await fetch(`${apiUrl}/sessions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ guestToken: guestSessionId }),
          });
          if (res.ok) {
            set({ isRegistered: true });
          }
        } catch {
          // Silently fail — will retry next time
        }
      },

      clearGuestSession: () => {
        set({ guestSessionId: null, isRegistered: false });
      },
    }),
    {
      name: 'elan-session-storage',
    }
  )
);
