import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useCreditStore } from './useCreditStore'
import { CREDIT_COSTS } from '../app/billingConstants'

export interface BillingState {
  // Legacy tier field kept for backward compatibility
  tier: 'free' | 'pro' | 'enterprise'

  // Credit-based access checks
  canUseFeature: (feature: string) => boolean
  checkQuota: () => { allowed: boolean; remaining: number; message?: string }

  // Actions (legacy, no-op in credit system)
  upgrade: (tier: 'free' | 'pro' | 'enterprise') => void
}

export const useBillingStore = create<BillingState>()(
  persist(
    (set, get) => ({
      tier: 'free',

      // In pure credit system, all features are available if you have credits
      canUseFeature: (feature: string): boolean => {
        const costEntry = CREDIT_COSTS.find((c) => c.module === feature)
        const cost = costEntry ? costEntry.cost : 10
        const { credits } = useCreditStore.getState()
        return credits >= cost
      },

      checkQuota: () => {
        const { credits } = useCreditStore.getState()
        if (credits > 0) {
          return { allowed: true, remaining: credits }
        }
        return {
          allowed: false,
          remaining: 0,
          message: '积分不足，请先充值积分以继续使用AI分析功能',
        }
      },

      // Legacy upgrade action — no-op in credit system
      upgrade: () => {
        // No-op: credit system has no tiers
      },
    }),
    {
      name: 'billing-store',
    }
  )
)
