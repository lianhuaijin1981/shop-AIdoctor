import { NavLink } from 'react-router'
import {
  LayoutDashboard, Activity, ClipboardList, Bot, User,
} from 'lucide-react'
import { cn } from '../lib/utils'

const tabs = [
  { to: '/', icon: LayoutDashboard, label: '工作台' },
  { to: '/health', icon: Activity, label: '诊断' },
  { to: '/report', icon: ClipboardList, label: '报告' },
  { to: '/assistant', icon: Bot, label: '助手' },
  { to: '/login', icon: User, label: '我的' },
]

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 safe-bottom">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 w-16 h-full no-select',
                isActive ? 'text-amber-400' : 'text-slate-400'
              )
            }
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
