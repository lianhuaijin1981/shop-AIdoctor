import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserTier = 'free' | 'pro' | 'enterprise'

export interface DBUser {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  tier: UserTier
  createdAt: string
  usage: {
    analysisCount: number
    analysisLimit: number
    lastAnalysisDate: string
  }
}

interface AuthState {
  user: DBUser | null
  isLoggedIn: boolean
  isLoading: boolean
  isGuest: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, phone?: string) => Promise<void>
  logout: () => void
  loadUser: () => void
  updateUser: (data: Partial<DBUser>) => void
  enableGuest: () => void
  checkUsage: () => { allowed: boolean; remaining: number; message?: string }
}

const generateId = () => Math.random().toString(36).substring(2, 15) + Date.now().toString(36)

const getTierConfig = (tier: UserTier) => {
  const configs: Record<UserTier, { limit: number; label: string }> = {
    free: { limit: 10, label: '免费版' },
    pro: { limit: 100, label: '专业版' },
    enterprise: { limit: 999999, label: '企业版' },
  }
  return configs[tier]
}

const STORAGE_KEY = 'auth-user'
const GUEST_KEY = 'auth-guest'

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      isLoading: false,
      isGuest: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          await new Promise((resolve) => setTimeout(resolve, 800))

          const usersJson = localStorage.getItem('registered-users')
          const users: DBUser[] = usersJson ? JSON.parse(usersJson) : []
          const found = users.find((u) => u.email === email)

          if (!found) {
            throw new Error('用户不存在，请先注册')
          }

          // In local mode, we just check email exists
          // Password would be verified server-side in production
          if (password.length < 6) {
            throw new Error('密码错误')
          }

          localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
          set({ user: found, isLoggedIn: true, isGuest: false })
        } finally {
          set({ isLoading: false })
        }
      },

      register: async (name: string, email: string, _password: string, phone?: string) => {
        set({ isLoading: true })
        try {
          await new Promise((resolve) => setTimeout(resolve, 800))

          const usersJson = localStorage.getItem('registered-users')
          const users: DBUser[] = usersJson ? JSON.parse(usersJson) : []

          if (users.some((u) => u.email === email)) {
            throw new Error('该邮箱已被注册')
          }

          const newUser: DBUser = {
            id: generateId(),
            name,
            email,
            phone,
            tier: 'free',
            createdAt: new Date().toISOString(),
            usage: {
              analysisCount: 0,
              analysisLimit: 10,
              lastAnalysisDate: new Date().toDateString(),
            },
          }

          users.push(newUser)
          localStorage.setItem('registered-users', JSON.stringify(users))
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
          set({ user: newUser, isLoggedIn: true, isGuest: false })
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        localStorage.removeItem(STORAGE_KEY)
        localStorage.removeItem(GUEST_KEY)
        set({ user: null, isLoggedIn: false, isGuest: false })
      },

      loadUser: () => {
        try {
          const guestFlag = localStorage.getItem(GUEST_KEY)
          if (guestFlag === 'true') {
            set({ isGuest: true, isLoggedIn: false, user: null })
            return
          }

          const stored = localStorage.getItem(STORAGE_KEY)
          if (stored) {
            const user: DBUser = JSON.parse(stored)
            set({ user, isLoggedIn: true, isGuest: false })
          }
        } catch {
          // ignore
        }
      },

      updateUser: (data: Partial<DBUser>) => {
        const { user } = get()
        if (!user) return
        const updated = { ...user, ...data }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))

        // Also update in registered-users
        const usersJson = localStorage.getItem('registered-users')
        if (usersJson) {
          const users: DBUser[] = JSON.parse(usersJson)
          const idx = users.findIndex((u) => u.id === user.id)
          if (idx >= 0) {
            users[idx] = updated
            localStorage.setItem('registered-users', JSON.stringify(users))
          }
        }
        set({ user: updated })
      },

      enableGuest: () => {
        localStorage.setItem(GUEST_KEY, 'true')
        set({ isGuest: true, isLoggedIn: false, user: null })
      },

      checkUsage: () => {
        const { user, isGuest } = get()
        if (isGuest) {
          return { allowed: true, remaining: 999999, message: '游客模式，不限次数' }
        }
        if (!user) {
          return { allowed: false, remaining: 0, message: '请先登录' }
        }
        const config = getTierConfig(user.tier)
        const today = new Date().toDateString()
        let count = user.usage.analysisCount
        if (user.usage.lastAnalysisDate !== today) {
          count = 0
        }
        const remaining = config.limit - count
        if (remaining <= 0) {
          return {
            allowed: false,
            remaining: 0,
            message: `今日${config.label}分析次数已用完（${config.limit}次），请升级套餐`,
          }
        }
        return { allowed: true, remaining }
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({ user: state.user, isLoggedIn: state.isLoggedIn, isGuest: state.isGuest }),
    }
  )
)

export { getTierConfig }
