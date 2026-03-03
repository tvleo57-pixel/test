import { create } from 'zustand';

type SettingsState = {
  language: string;
  theme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
};

type AppState = {
  favorites: string[];
  lastRead: string | null;
  settings: SettingsState;
  toggleFavorite: (duaId: string) => void;
  setLastRead: (duaId: string) => void;
  updateTheme: (theme: SettingsState['theme']) => void;
};

export const useAppStore = create<AppState>((set) => ({
  favorites: [],
  lastRead: null,
  settings: {
    language: 'en',
    theme: 'system',
    notificationsEnabled: false,
  },
  toggleFavorite: (duaId) =>
    set((state) => ({
      favorites: state.favorites.includes(duaId)
        ? state.favorites.filter((id) => id !== duaId)
        : [...state.favorites, duaId],
    })),
  setLastRead: (duaId) => set({ lastRead: duaId }),
  updateTheme: (theme) =>
    set((state) => ({
      settings: {
        ...state.settings,
        theme,
      },
    })),
}));
