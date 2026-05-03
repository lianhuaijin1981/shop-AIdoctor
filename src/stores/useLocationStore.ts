import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LocationInput, LocationResult } from '../types'

interface LocationState {
  input: LocationInput
  result: LocationResult | null
  isAnalyzing: boolean
  setInput: (input: Partial<LocationInput>) => void
  setResult: (result: LocationResult | null) => void
  setIsAnalyzing: (v: boolean) => void
  reset: () => void
}

const defaultInput: LocationInput = {
  address: '',
  city: '上海',
  area: 30,
  monthlyRent: 8000,
  industry: '便利店',
  targetCustomers: ['社区居民', '学生'],
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      input: { ...defaultInput },
      result: null,
      isAnalyzing: false,
      setInput: (partial) => set((s) => ({ input: { ...s.input, ...partial } })),
      setResult: (result) => set({ result }),
      setIsAnalyzing: (v) => set({ isAnalyzing: v }),
      reset: () => set({ input: { ...defaultInput }, result: null, isAnalyzing: false }),
    }),
    { name: 'location-store' }
  )
)
