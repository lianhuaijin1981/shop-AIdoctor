import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface DBStore {
  id: string
  name: string
  address: string
  area: number
  monthlyRent: number
  businessType: string
  storeType: string
  operationMode: string
  staffCount: number
  dailyFlow: number
  skuCount: number
  createdAt: number
  updatedAt: number
}

interface StoreState {
  stores: DBStore[]
  currentStore: DBStore | null
  isLoading: boolean
  error: string | null

  // Actions
  createStore: (data: Omit<DBStore, 'id' | 'createdAt' | 'updatedAt'>) => Promise<DBStore>
  loadStores: () => Promise<void>
  setCurrentStore: (store: DBStore | null) => void
  updateStore: (id: string, data: Partial<DBStore>) => Promise<void>
  deleteStore: (id: string) => Promise<void>
}

// Generate unique id
function generateId(): string {
  return `store_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

// Default demo store
function createDefaultStore(): DBStore {
  return {
    id: 'store_default_001',
    name: '阳光便利店',
    address: '上海市浦东新区张江镇紫薇路188号',
    area: 45,
    monthlyRent: 8500,
    businessType: 'community',
    storeType: 'convenience',
    operationMode: 'self',
    staffCount: 3,
    dailyFlow: 200,
    skuCount: 1200,
    createdAt: Date.now() - 86400000 * 30,
    updatedAt: Date.now(),
  }
}

export const useStoreStore = create<StoreState>()(
  persist(
    (set, get) => ({
      stores: [createDefaultStore()],
      currentStore: createDefaultStore(),
      isLoading: false,
      error: null,

      createStore: async (data) => {
        const now = Date.now()
        const newStore: DBStore = {
          ...data,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        }
        set((s) => ({
          stores: [...s.stores, newStore],
          currentStore: newStore,
          error: null,
        }))
        return newStore
      },

      loadStores: async () => {
        set({ isLoading: true, error: null })
        try {
          // In a real app, this would fetch from an API or IndexedDB
          // For now, we use the persisted state
          const { stores } = get()
          if (stores.length === 0) {
            const defaultStore = createDefaultStore()
            set({ stores: [defaultStore], currentStore: defaultStore })
          }
        } catch (err) {
          set({ error: err instanceof Error ? err.message : '加载店铺失败' })
        } finally {
          set({ isLoading: false })
        }
      },

      setCurrentStore: (store) => {
        set({ currentStore: store })
        if (store) {
          // Also update app store name for compatibility
          try {
            const appStore = JSON.parse(localStorage.getItem('app-store') || '{}')
            appStore.state = { ...appStore.state, storeName: store.name }
            localStorage.setItem('app-store', JSON.stringify(appStore))
          } catch {
            // silently ignore
          }
        }
      },

      updateStore: async (id, data) => {
        const now = Date.now()
        set((s) => {
          const updatedStores = s.stores.map((store) =>
            store.id === id ? { ...store, ...data, updatedAt: now } : store
          )
          const updatedStore = updatedStores.find((s) => s.id === id) ?? null
          return {
            stores: updatedStores,
            currentStore:
              s.currentStore?.id === id ? updatedStore : s.currentStore,
            error: null,
          }
        })
      },

      deleteStore: async (id) => {
        set((s) => {
          const filtered = s.stores.filter((store) => store.id !== id)
          const isCurrentDeleted = s.currentStore?.id === id
          return {
            stores: filtered,
            currentStore: isCurrentDeleted ? (filtered[0] ?? null) : s.currentStore,
            error: null,
          }
        })
      },
    }),
    {
      name: 'store-management',
      partialize: (state) => ({
        stores: state.stores,
        currentStore: state.currentStore,
      }),
    }
  )
)
