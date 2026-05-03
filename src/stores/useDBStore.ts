// ============================================
// Database State Store (Zustand)
// 管理：存储模式、当前用户、当前店铺、加载状态
// ============================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DBMode, DBUser, DBStore } from '../db/types'
import { setDBMode, getDBMode, canSwitchToOnline } from '../db'

interface DBState {
  // 当前存储模式
  mode: DBMode

  // 当前登录用户
  currentUser: DBUser | null

  // 当前选中的店铺
  currentStore: DBStore | null

  // 加载状态
  isLoading: boolean
  loadingMessage: string

  // 在线模式是否可用
  onlineAvailable: boolean

  // 店铺列表（本地缓存）
  storeList: DBStore[]

  // 操作方法
  switchMode: (mode: DBMode) => void
  setCurrentUser: (user: DBUser | null) => void
  setCurrentStore: (store: DBStore | null) => void
  setLoading: (loading: boolean, message?: string) => void
  refreshOnlineAvailability: () => void
  setStoreList: (stores: DBStore[]) => void

  // 工具方法
  isProUser: () => boolean
  hasReachedLimit: () => boolean
  getUsagePercent: () => number
}

export const useDBStore = create<DBState>()(
  persist(
    (set, get) => ({
      // 初始状态
      mode: getDBMode(),
      currentUser: null,
      currentStore: null,
      isLoading: false,
      loadingMessage: '',
      onlineAvailable: canSwitchToOnline(),
      storeList: [],

      // 切换存储模式
      switchMode(mode) {
        if (mode === 'online' && !canSwitchToOnline()) {
          console.warn('[DBStore] Supabase 未配置，无法切换到在线模式')
          set({ mode: 'local', onlineAvailable: false })
          setDBMode('local')
          return
        }
        setDBMode(mode)
        set({ mode })
      },

      // 设置当前用户
      setCurrentUser(user) {
        set({ currentUser: user })
      },

      // 设置当前店铺
      setCurrentStore(store) {
        set({ currentStore: store })
      },

      // 设置加载状态
      setLoading(loading, message = '') {
        set({ isLoading: loading, loadingMessage: message })
      },

      // 刷新在线模式可用性
      refreshOnlineAvailability() {
        set({ onlineAvailable: canSwitchToOnline() })
      },

      // 设置店铺列表
      setStoreList(stores) {
        set({ storeList: stores })
      },

      // 是否是专业版用户
      isProUser() {
        const user = get().currentUser
        if (!user) return false
        return user.tier === 'pro' || user.tier === 'enterprise'
      },

      // 是否已达到使用上限
      hasReachedLimit() {
        const user = get().currentUser
        if (!user) return false
        if (user.tier === 'enterprise') return false
        return user.monthlyUsage >= user.monthlyLimit
      },

      // 获取使用百分比
      getUsagePercent() {
        const user = get().currentUser
        if (!user || user.monthlyLimit === 0) return 0
        return Math.min(100, Math.round((user.monthlyUsage / user.monthlyLimit) * 100))
      },
    }),
    {
      name: 'db-store',
      // 只持久化 mode 和 currentUser、currentStore
      partialize: (state) => ({
        mode: state.mode,
        currentUser: state.currentUser,
        currentStore: state.currentStore,
      }),
    }
  )
)
