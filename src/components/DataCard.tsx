import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '../lib/utils'

interface DataCardProps {
  title: string
  value: string | number
  unit?: string
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  className?: string
}

export default function DataCard({ title, value, unit, change, changeLabel, icon, className }: DataCardProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0
  const isNeutral = change !== undefined && change === 0

  return (
    <div
      className={cn(
        'bg-slate-900 border border-slate-800 rounded-lg p-4 hover:border-slate-700 transition-colors',
        className
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500 font-medium">{title}</span>
        {icon && <div className="text-slate-600">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-bold text-slate-100">{value}</span>
        {unit && <span className="text-xs text-slate-500">{unit}</span>}
      </div>
      {change !== undefined && (
        <div className="flex items-center gap-1 mt-1.5">
          {isPositive && <TrendingUp className="w-3 h-3 text-emerald-400" />}
          {isNegative && <TrendingDown className="w-3 h-3 text-rose-400" />}
          {isNeutral && <Minus className="w-3 h-3 text-slate-500" />}
          <span
            className={cn(
              'text-xs font-medium',
              isPositive && 'text-emerald-400',
              isNegative && 'text-rose-400',
              isNeutral && 'text-slate-500'
            )}
          >
            {isPositive ? '+' : ''}
            {change}%
          </span>
          {changeLabel && <span className="text-xs text-slate-600 ml-1">{changeLabel}</span>}
        </div>
      )}
    </div>
  )
}
