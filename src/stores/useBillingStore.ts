import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { FEATURE_TIERS, TIER_LIMITS } from '../app/billingConstants'

export interface BillingState {
  tier: 'free' | 'pro' | 'enterprise'
  monthlyUsage: number
  usageResetDate: string
  isPro: boolean
  isEnterprise: boolean
  canUseFeature: (feature: string) => boolean
  incrementUsage: () => void
  checkQuota: () => { allowed: boolean; remaining: number; message?: string }
  upgrade: (tier: 'free' | 'pro' | 'enterprise') => void
  resetUsage: () => void
  setUsageResetDate: (date: string) => void
}

function getTierPriority(tier: string): number {
  switch (tier) {
    case 'free':
      return 1
    case 'pro':
      return 2
    case 'enterprise':
      return 3
    default:
      return 0
  }
}

function getNextMonthDate(): string {
  const now = new Date()
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
  return nextMonth.toISOString().split('T')[0]
}

export const useBillingStore = create<BillingState>()(
  persist(
    (set, get) => ({
      tier: 'free',
      monthlyUsage: 0,
      usageResetDate: getNextMonthDate(),
      isPro: false,
      isEnterprise: false,

      canUseFeature: (feature: string): boolean => {
        const state = get()
        const requiredTier = FEATURE_TIERS[feature] || 'pro'
        const userPriority = getTierPriority(state.tier)
        const requiredPriority = getTierPriority(requiredTier)
        return userPriority >= requiredPriority
      },

      incrementUsage: () => {
        const state = get()
        // Pro and Enterprise have unlimited usage
        if (state.tier === 'pro' || state.tier === 'enterprise') {
          set((s) => ({ monthlyUsage: s.monthlyUsage + 1 }))
          return
        }
        const limit = TIER_LIMITS[state.tier] || 3
        if (state.monthlyUsage < limit) {
          set((s) => ({ monthlyUsage: s.monthlyUsage + 1 }))
        }
      },

      checkQuota: () => {
        const state = get()
        const limit = TIER_LIMITS[state.tier] || 3
        const remaining = Math.max(0, limit - state.monthlyUsage)

        if (state.tier === 'pro' || state.tier === 'enterprise') {
          return { allowed: true, remaining: 999 }
        }

        if (state.monthlyUsage >= limit) {
          return {
            allowed: false,
            remaining: 0,
            message: `本月AI分析次数已用完（${limit}次），升级专业版可享受无限次分析`,
          }
        }

        return { allowed: true, remaining }
      },

      upgrade: (tier: 'free' | 'pro' | 'enterprise') => {
        set({
          tier,
          isPro: tier === 'pro' || tier === 'enterprise',
          isEnterprise: tier === 'enterprise',
        })
      },

      resetUsage: () => {
        set({
          monthlyUsage: 0,
          usageResetDate: getNextMonthDate(),
        })
      },

      setUsageResetDate: (date: string) => {
        set({ usageResetDate: date })
      },
    }),
    {
      name: 'billing-store',
    }
  )
)
