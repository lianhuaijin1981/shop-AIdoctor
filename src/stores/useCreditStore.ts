import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CreditHistory {
  id: string
  type: 'earn' | 'spend' | 'recharge'
  amount: number
  reason: string
  module?: string
  timestamp: string
  balance: number
}

export interface CreditCost {
  module: string
  label: string
  cost: number
  icon: string
}

export interface RechargeTier {
  id: string
  amount: number
  credits: number
  bonus: number
  label: string
  color: string
  recommended?: boolean
}

export const RECHARGE_TIERS: RechargeTier[] = [
  { id: 't10', amount: 10, credits: 10, bonus: 0, label: '体验', color: 'slate' },
  { id: 't50', amount: 50, credits: 60, bonus: 10, label: '入门', color: 'sky' },
  { id: 't100', amount: 100, credits: 120, bonus: 20, label: '推荐', color: 'amber', recommended: true },
  { id: 't200', amount: 200, credits: 260, bonus: 60, label: '进阶', color: 'emerald' },
  { id: 't500', amount: 500, credits: 750, bonus: 250, label: '专业', color: 'violet' },
  { id: 't1000', amount: 1000, credits: 2000, bonus: 1000, label: '企业', color: 'rose' },
]

export const CREDIT_COSTS: CreditCost[] = [
  { module: 'location', label: 'AI选址评估', cost: 10, icon: 'MapPin' },
  { module: 'health', label: 'AI经营诊断', cost: 10, icon: 'Activity' },
  { module: 'shelf', label: 'AI货架陈列', cost: 10, icon: 'Camera' },
  { module: 'product', label: 'AI选品优化', cost: 10, icon: 'Layers' },
  { module: 'customer', label: 'AI客群分析', cost: 10, icon: 'Users' },
  { module: 'contract', label: 'AI合同审核', cost: 10, icon: 'FileText' },
  { module: 'report', label: 'AI诊断报告', cost: 20, icon: 'ClipboardList' },
  { module: 'assistant', label: 'AI助手对话', cost: 2, icon: 'GraduationCap' },
]

const COST_PER_DIAGNOSIS = 10
const COST_PER_REPORT = 20
const REGISTER_BONUS = 100
const DAILY_CHECKIN_CREDITS = 2
const SHARE_BONUS = 5
const INVITE_BONUS = 20

function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
}

interface CreditState {
  credits: number
  totalEarned: number
  totalSpent: number
  history: CreditHistory[]
  lastCheckinDate: string | null

  // Actions
  initCredits: () => void
  earn: (amount: number, reason: string, module?: string) => void
  spend: (amount: number, reason: string, module?: string) => boolean
  check: (amount: number) => { enough: boolean; remaining: number }
  getHistory: () => CreditHistory[]
  recharge: (tierId: string) => boolean
  dailyCheckin: () => { success: boolean; message: string }
  shareBonus: () => { success: boolean; message: string }
  inviteBonus: () => { success: boolean; message: string }
  getCostForModule: (module: string) => number
}

const STORAGE_KEY = 'credit-store'

export const useCreditStore = create<CreditState>()(
  persist(
    (set, get) => ({
      credits: 0,
      totalEarned: 0,
      totalSpent: 0,
      history: [],
      lastCheckinDate: null,

      initCredits: () => {
        const state = get()
        if (state.credits > 0) return // Already initialized

        const now = new Date().toISOString()
        const newHistory: CreditHistory = {
          id: generateId(),
          type: 'earn',
          amount: REGISTER_BONUS,
          reason: '新用户注册奖励',
          timestamp: now,
          balance: REGISTER_BONUS,
        }

        set({
          credits: REGISTER_BONUS,
          totalEarned: REGISTER_BONUS,
          totalSpent: 0,
          history: [newHistory],
          lastCheckinDate: null,
        })
      },

      earn: (amount: number, reason: string, module?: string) => {
        const state = get()
        const newBalance = state.credits + amount
        const historyItem: CreditHistory = {
          id: generateId(),
          type: 'earn',
          amount,
          reason,
          module,
          timestamp: new Date().toISOString(),
          balance: newBalance,
        }

        set({
          credits: newBalance,
          totalEarned: state.totalEarned + amount,
          history: [historyItem, ...state.history],
        })
      },

      spend: (amount: number, reason: string, module?: string) => {
        const state = get()
        if (state.credits < amount) return false

        const newBalance = state.credits - amount
        const historyItem: CreditHistory = {
          id: generateId(),
          type: 'spend',
          amount,
          reason,
          module,
          timestamp: new Date().toISOString(),
          balance: newBalance,
        }

        set({
          credits: newBalance,
          totalSpent: state.totalSpent + amount,
          history: [historyItem, ...state.history],
        })
        return true
      },

      check: (amount: number) => {
        const { credits } = get()
        return {
          enough: credits >= amount,
          remaining: credits,
        }
      },

      getHistory: () => {
        return get().history
      },

      recharge: (tierId: string) => {
        const tier = RECHARGE_TIERS.find((t) => t.id === tierId)
        if (!tier) return false

        const state = get()
        const totalCredits = tier.credits + tier.bonus
        const newBalance = state.credits + totalCredits
        const historyItem: CreditHistory = {
          id: generateId(),
          type: 'recharge',
          amount: totalCredits,
          reason: `充值 ¥${tier.amount} - ${tier.label}套餐`,
          timestamp: new Date().toISOString(),
          balance: newBalance,
        }

        set({
          credits: newBalance,
          totalEarned: state.totalEarned + totalCredits,
          history: [historyItem, ...state.history],
        })
        return true
      },

      dailyCheckin: () => {
        const state = get()
        const today = new Date().toDateString()

        if (state.lastCheckinDate === today) {
          return { success: false, message: '今日已签到，明天再来吧' }
        }

        const newBalance = state.credits + DAILY_CHECKIN_CREDITS
        const historyItem: CreditHistory = {
          id: generateId(),
          type: 'earn',
          amount: DAILY_CHECKIN_CREDITS,
          reason: '每日签到奖励',
          timestamp: new Date().toISOString(),
          balance: newBalance,
        }

        set({
          credits: newBalance,
          totalEarned: state.totalEarned + DAILY_CHECKIN_CREDITS,
          lastCheckinDate: today,
          history: [historyItem, ...state.history],
        })

        return { success: true, message: `签到成功！获得${DAILY_CHECKIN_CREDITS}积分` }
      },

      shareBonus: () => {
        const state = get()
        const newBalance = state.credits + SHARE_BONUS
        const historyItem: CreditHistory = {
          id: generateId(),
          type: 'earn',
          amount: SHARE_BONUS,
          reason: '分享奖励',
          timestamp: new Date().toISOString(),
          balance: newBalance,
        }

        set({
          credits: newBalance,
          totalEarned: state.totalEarned + SHARE_BONUS,
          history: [historyItem, ...state.history],
        })

        return { success: true, message: `分享成功！获得${SHARE_BONUS}积分` }
      },

      inviteBonus: () => {
        const state = get()
        const newBalance = state.credits + INVITE_BONUS
        const historyItem: CreditHistory = {
          id: generateId(),
          type: 'earn',
          amount: INVITE_BONUS,
          reason: '邀请好友奖励',
          timestamp: new Date().toISOString(),
          balance: newBalance,
        }

        set({
          credits: newBalance,
          totalEarned: state.totalEarned + INVITE_BONUS,
          history: [historyItem, ...state.history],
        })

        return { success: true, message: `邀请成功！获得${INVITE_BONUS}积分` }
      },

      getCostForModule: (module: string) => {
        if (module === 'report') return COST_PER_REPORT
        return COST_PER_DIAGNOSIS
      },
    }),
    {
      name: STORAGE_KEY,
    }
  )
)

export { COST_PER_DIAGNOSIS, COST_PER_REPORT, REGISTER_BONUS }
