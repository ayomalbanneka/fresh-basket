import type { AppUser } from "@/data/user";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type AppState = {
  user: AppUser | null;
  seenOnboarding: boolean;
  setUser: (user: AppUser | null) => void;
  finishOnboarding: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      seenOnboarding: false,
      setUser: (user) => set({ user }),
      finishOnboarding: () => set({ seenOnboarding: true }),
    }),
    {
      name: "fresh-basket-app",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ seenOnboarding: s.seenOnboarding }),
    },
  ),
);

export const selectSignedIn = (s: AppState) => s.user !== null;