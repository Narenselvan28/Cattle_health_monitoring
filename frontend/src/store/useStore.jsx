import { create } from 'zustand';

import i18n from '../i18n/i18n';

const useStore = create((set) => ({
  language: i18n.language || 'en',
  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    set({ language: lang });
  },
  
  alerts: [],
  addAlert: (alert) => set((state) => ({ 
    alerts: [alert, ...state.alerts] 
  })),
  clearAlerts: () => set({ alerts: [] }),

  cattleList: [],
  setCattleList: (list) => set({ cattleList: list }),
  updateCattleStatus: (id, status) => set((state) => ({
    cattleList: state.cattleList.map(c => 
      c.id === id ? { ...c, status } : c
    )
  }))
}));

export default useStore;
