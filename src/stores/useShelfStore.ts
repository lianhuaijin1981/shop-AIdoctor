import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ShelfInput, ShelfResult } from '../types'

interface ShelfState {
  input: ShelfInput
  result: ShelfResult | null
  isAnalyzing: boolean
  setInput: (input: Partial<ShelfInput>) => void
  setResult: (result: ShelfResult | null) => void
  setIsAnalyzing: (v: boolean) => void
  reset: () => void
}

const defaultInput: ShelfInput = {
  storeId: 'store-001',
  shelfPhotos: [],
  shelfCount: 4,
  totalSKUs: 35,
  categoryMix: [
    { category: '饮料', ratio: 0.28 },
    { category: '零食', ratio: 0.24 },
    { category: '日用品', ratio: 0.15 },
    { category: '速食', ratio: 0.13 },
    { category: '糖果', ratio: 0.10 },
    { category: '乳制品', ratio: 0.10 },
  ],
}

export const useShelfStore = create<ShelfState>()(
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
    { name: 'shelf-store' }
  )
)
