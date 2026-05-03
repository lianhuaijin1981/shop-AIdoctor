import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  sidebarCollapsed: boolean
  storeName: string
  toggleSidebar: () => void
  setStoreName: (name: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      storeName: '阳光便利店',
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setStoreName: (name) => set({ storeName: name }),
    }),
    { name: 'app-store' }
  )
)
