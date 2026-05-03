import { useState } from 'react'
import { useLocation } from 'react-router'
import { Search, Bell, Menu, ChevronDown, X } from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'
import { cn } from '../lib/utils'
import ModelConfig from './ModelConfig'

const breadcrumbMap: Record<string, string> = {
  '/': '工作台',
  '/location': '选址评估',
  '/health': '经营诊断',
  '/shelf': '货架陈列',
  '/product': '选品优化',
  '/customer': '客群分析',
  '/contract': '合同审核',
  '/report': '诊断报告',
  '/assistant': 'AI助手',
}

export default function AppHeader() {
  const location = useLocation()
  const storeName = useAppStore((s) => s.storeName)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const title = breadcrumbMap[location.pathname] || '工作台'

  const notifications = [
    { id: '1', title: '选址评估完成', time: '10分钟前', unread: true },
    { id: '2', title: '经营诊断发现2项高风险', time: '1小时前', unread: true },
    { id: '3', title: '货架缺货提醒：恰恰每日坚果', time: '3小时前', unread: false },
  ]

  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex flex-col">
          <h1 className="text-sm font-semibold text-slate-100">{title}</h1>
          <span className="text-[10px] text-slate-500 hidden sm:block">{storeName}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {searchOpen ? (
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                autoFocus
                type="text"
                placeholder="搜索..."
                className="w-48 md:w-64 bg-slate-900 border border-slate-700 rounded-md pl-8 pr-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
                onBlur={() => setSearchOpen(false)}
              />
            </div>
            <button onClick={() => setSearchOpen(false)} className="p-1 text-slate-400 hover:text-slate-100">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {notifications.some((n) => n.unread) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden">
              <div className="px-3 py-2 border-b border-slate-800 text-xs font-medium text-slate-400">通知</div>
              {notifications.map((n) => (
                <div key={n.id} className="px-3 py-2.5 hover:bg-slate-800/50 cursor-pointer flex items-start gap-2">
                  {n.unread && <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />}
                  <div className={cn('flex-1', !n.unread && 'pl-3.5')}>```
                    <div className="text-sm text-slate-200">{n.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <ModelConfig />
        </div>

        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <div className="w-7 h-7 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 text-xs font-medium">
            店
          </div>
          <span className="text-sm text-slate-300 hidden md:block">店主</span>
          <ChevronDown className="w-3 h-3 text-slate-500 hidden md:block" />
        </div>
      </div>
    </header>
  )
}
