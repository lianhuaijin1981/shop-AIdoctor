import { useNavigate } from 'react-router'
import {
  User,
  Store,
  ArrowRightLeft,
  CreditCard,
  Settings,
  LogOut,
  Crown,
  Building2,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { Avatar, AvatarFallback } from '../ui/avatar'
import { useAuthStore, type UserTier } from '../../stores/useAuthStore'
import { cn } from '../../lib/utils'

const tierBadgeClass: Record<UserTier, string> = {
  free: 'bg-slate-700 text-slate-300',
  pro: 'bg-amber-500/20 text-amber-400',
  enterprise: 'bg-emerald-500/20 text-emerald-400',
}

const tierLabels: Record<UserTier, string> = {
  free: '免费版',
  pro: '专业版',
  enterprise: '企业版',
}

export default function UserMenu() {
  const navigate = useNavigate()
  const { user, isGuest, logout } = useAuthStore()

  const displayName = isGuest ? '游客' : user?.name || '用户'
  const displayEmail = isGuest ? '游客模式' : user?.email || ''
  const tier: UserTier = user?.tier || 'free'
  const tierClass = tierBadgeClass[tier]
  const tierLabel = tierLabels[tier]
  const fallbackChar = displayName.charAt(0) || '用'

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 pl-2 border-l border-slate-800 hover:bg-slate-800/50 rounded-md py-1 pr-1 transition-colors">
          <Avatar className="w-7 h-7">
            <AvatarFallback
              className={cn(
                'text-xs font-medium',
                isGuest
                  ? 'bg-slate-700 text-slate-400'
                  : 'bg-amber-500/20 text-amber-400'
              )}
            >
              {fallbackChar}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm text-slate-300 leading-tight">{displayName}</span>
            <span className="text-[10px] text-slate-500 leading-tight">{tierLabel}</span>
          </div>
          <ArrowRightLeft className="w-3 h-3 text-slate-500 hidden md:block" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-56 bg-slate-900 border-slate-700 text-slate-100"
      >
        <DropdownMenuLabel className="flex flex-col gap-1 pb-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-200">{displayName}</span>
            <span
              className={cn(
                'text-[10px] px-1.5 py-0.5 rounded-full font-medium flex items-center gap-1',
                tierClass
              )}
            >
              {tier === 'pro' && <Crown className="w-3 h-3" />}
              {tier === 'enterprise' && <Building2 className="w-3 h-3" />}
              {tierLabel}
            </span>
          </div>
          <span className="text-xs text-slate-500 font-normal">{displayEmail}</span>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-slate-700" />

        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => navigate('/app/profile')}
            className="text-slate-300 focus:bg-slate-800 focus:text-slate-100 cursor-pointer gap-2"
          >
            <User className="w-4 h-4 text-slate-500" />
            个人中心
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => navigate('/app')}
            className="text-slate-300 focus:bg-slate-800 focus:text-slate-100 cursor-pointer gap-2"
          >
            <Store className="w-4 h-4 text-slate-500" />
            我的店铺
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => navigate('/app/location')}
            className="text-slate-300 focus:bg-slate-800 focus:text-slate-100 cursor-pointer gap-2"
          >
            <ArrowRightLeft className="w-4 h-4 text-slate-500" />
            切换店铺
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => navigate('/subscription')}
            className="text-slate-300 focus:bg-slate-800 focus:text-slate-100 cursor-pointer gap-2"
          >
            <CreditCard className="w-4 h-4 text-slate-500" />
            订阅管理
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => navigate('/app/settings')}
            className="text-slate-300 focus:bg-slate-800 focus:text-slate-100 cursor-pointer gap-2"
          >
            <Settings className="w-4 h-4 text-slate-500" />
            设置
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-slate-700" />

        <DropdownMenuItem
          onClick={handleLogout}
          className="text-rose-400 focus:bg-rose-500/10 focus:text-rose-400 cursor-pointer gap-2"
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


