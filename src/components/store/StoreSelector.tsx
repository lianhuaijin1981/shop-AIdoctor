import { useState } from 'react'
import { ChevronDown, Plus, Settings, Store, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStoreStore } from '@/stores/useStoreStore'
import { getStoreTypeLabel } from '@/app/storeConstants'
import CreateStoreModal from './CreateStoreModal'

export default function StoreSelector() {
  const stores = useStoreStore((s) => s.stores)
  const currentStore = useStoreStore((s) => s.currentStore)
  const setCurrentStore = useStoreStore((s) => s.setCurrentStore)
  const [open, setOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all border',
            open
              ? 'bg-slate-800 border-amber-500/40 text-slate-100'
              : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100'
          )}
        >
          <Store className="w-4 h-4 text-amber-400" />
          <span className="max-w-[120px] truncate">
            {currentStore?.name ?? '选择店铺'}
          </span>
          {currentStore?.storeType && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              {getStoreTypeLabel(currentStore.storeType)}
            </span>
          )}
          <ChevronDown
            className={cn(
              'w-3 h-3 text-slate-500 transition-transform',
              open && 'rotate-180'
            )}
          />
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-full mt-2 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden">
              <div className="px-3 py-2 border-b border-slate-800 text-xs font-medium text-slate-400 flex items-center justify-between">
                <span>我的店铺</span>
                <span className="text-slate-600">{stores.length} 家</span>
              </div>

              <div className="max-h-60 overflow-y-auto">
                {stores.map((store) => (
                  <button
                    key={store.id}
                    onClick={() => {
                      setCurrentStore(store)
                      setOpen(false)
                    }}
                    className={cn(
                      'w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-slate-800/50',
                      currentStore?.id === store.id
                        ? 'bg-amber-500/5'
                        : ''
                    )}
                  >
                    <div
                      className={cn(
                        'w-7 h-7 rounded-md flex items-center justify-center shrink-0 text-xs font-medium',
                        currentStore?.id === store.id
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-slate-800 text-slate-400'
                      )}
                    >
                      {store.name.slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'text-sm truncate',
                            currentStore?.id === store.id
                              ? 'text-amber-400 font-medium'
                              : 'text-slate-200'
                          )}
                        >
                          {store.name}
                        </span>
                        {currentStore?.id === store.id && (
                          <Check className="w-3 h-3 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {store.address || '暂无地址'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-800 p-2 space-y-1">
                <button
                  onClick={() => {
                    setOpen(false)
                    setCreateOpen(true)
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-sm text-amber-400 hover:bg-amber-500/10 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  新建店铺
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-sm text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  管理店铺
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <CreateStoreModal open={createOpen} onOpenChange={setCreateOpen} />
    </>
  )
}
