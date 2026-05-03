import { useState } from 'react'
import { NavLink } from 'react-router'
import {
  LayoutDashboard,
  MapPin,
  Activity,
  Layers,
  PackageSearch,
  Users,
  FileText,
  ClipboardList,
  Bot,
  Settings,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'
import { cn } from '../lib/utils'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '工作台' },
  { to: '/location', icon: MapPin, label: '选址评估' },
  { to: '/health', icon: Activity, label: '经营诊断' },
  { to: '/shelf', icon: Layers, label: '货架陈列' },
  { to: '/product', icon: PackageSearch, label: '选品优化' },
  { to: '/customer', icon: Users, label: '客群分析' },
  { to: '/contract', icon: FileText, label: '合同审核' },
  { to: '/report', icon: ClipboardList, label: '诊断报告' },
  { to: '/assistant', icon: Bot, label: 'AI助手' },
]

export default function AppSidebar() {
  const collapsed = useAppStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  const aiMode = useAppStore((s) => s.aiMode)
  const setAIMode = useAppStore((s) => s.setAIMode)
  const [showSettings, setShowSettings] = useState(false)

  return (
    <aside
      className={cn(
        'flex flex-col bg-slate-950 border-r border-slate-800 transition-all duration-300 h-screen',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="flex items-center h-14 px-3 border-b border-slate-800 shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-2 flex-1">
            <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center">
              <Bot className="w-4 h-4 text-slate-950" />
            </div>
            <span className="text-sm font-semibold text-slate-100 truncate">AI店铺诊断</span>
          </div>
        )}
        {collapsed && (
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center mx-auto">
            <Bot className="w-4 h-4 text-slate-950" />
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className={cn(
            'ml-auto p-1 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors',
            collapsed && 'mx-auto ml-0'
          )}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-2.5 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-amber-500/10 text-amber-400 font-medium'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              )
            }
          >
            <item.icon className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 p-2 space-y-1 shrink-0">
        <button
          onClick={() => setAIMode(aiMode === 'mock' ? 'real' : 'mock')}
          className={cn(
            'flex items-center gap-3 px-2.5 py-2 rounded-md text-sm transition-colors w-full',
            aiMode === 'real'
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-sky-500/10 text-sky-400'
          )}
        >
          <Cpu className="w-[18px] h-[18px] shrink-0" />
          {!collapsed && (
            <span className="truncate">{aiMode === 'mock' ? '模拟模式' : 'AI模式'}</span>
          )}
        </button>

        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-3 px-2.5 py-2 rounded-md text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors w-full"
        >
          <Settings className="w-[18px] h-[18px] shrink-0" />
          {!collapsed && <span className="truncate">设置</span>}
        </button>

        {showSettings && !collapsed && (
          <div className="px-2.5 py-2 text-xs text-slate-500 space-y-1">
            <div>API Key 配置</div>
            <input
              type="password"
              placeholder="输入 Gemini API Key"
              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
              onChange={(e) => useAppStore.getState().setApiKey(e.target.value)}
            />
          </div>
        )}
      </div>
    </aside>
  )
}
