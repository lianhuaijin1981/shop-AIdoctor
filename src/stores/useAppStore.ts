import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AIMode } from '../services/aiService'

interface AppState {
  sidebarCollapsed: boolean
  aiMode: AIMode
  apiKey: string
  storeName: string
  toggleSidebar: () => void
  setAIMode: (mode: AIMode) => void
  setApiKey: (key: string) => void
  setStoreName: (name: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      aiMode: 'mock',
      apiKey: '',
      storeName: '阳光便利店',
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setAIMode: (mode) => set({ aiMode: mode }),
      setApiKey: (key) => set({ apiKey: key }),
      setStoreName: (name) => set({ storeName: name }),
    }),
    { name: 'app-store' }
  )
)
