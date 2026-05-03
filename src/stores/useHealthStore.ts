import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { HealthInput, HealthResult } from '../types'

interface HealthState {
  input: HealthInput
  result: HealthResult | null
  isAnalyzing: boolean
  setInput: (input: Partial<HealthInput>) => void
  setResult: (result: HealthResult | null) => void
  setIsAnalyzing: (v: boolean) => void
  reset: () => void
}

const defaultInput: HealthInput = {
  storeName: '阳光便利店',
  monthlyRevenue: 68000,
  monthlyCost: 52000,
  staffCount: 2,
  area: 30,
  operatingDays: 30,
  inventoryValue: 85000,
  productCategories: ['饮料', '零食', '日用品', '速食', '烟草'],
}

export const useHealthStore = create<HealthState>()(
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
    { name: 'health-store' }
  )
)
