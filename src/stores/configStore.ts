import { create } from 'zustand';
import { AppConfig } from '@/types';

interface ConfigStore {
  config: AppConfig;
  updateConfig: (updates: Partial<AppConfig>) => void;
  resetConfig: () => void;
}

const defaultConfig: AppConfig = {
  jamesApiUrl: import.meta.env.VITE_JAMES_API_URL || 'http://localhost:8000',
  jamesApiTimeout: parseInt(import.meta.env.VITE_JAMES_API_TIMEOUT || '30000'),
  jwtEnabled: import.meta.env.VITE_JWT_ENABLED === 'true',
  appTitle: import.meta.env.VITE_APP_TITLE || 'James Mail Management Dashboard',
  refreshInterval: parseInt(import.meta.env.VITE_REFRESH_INTERVAL || '30000'),
};

export const useConfigStore = create<ConfigStore>((set) => ({
  config: defaultConfig,
  
  updateConfig: (updates: Partial<AppConfig>) => {
    set((state) => ({
      config: { ...state.config, ...updates },
    }));
  },
  
  resetConfig: () => {
    set({ config: defaultConfig });
  },
}));
