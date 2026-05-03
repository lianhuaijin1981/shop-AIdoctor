import { cn } from '../lib/utils'

type StatusType = 'success' | 'warning' | 'danger' | 'info' | 'normal'

interface StatusBadgeProps {
  status: StatusType
  text?: string
  className?: string
}

const config: Record<StatusType, string> = {
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  danger: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  info: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  normal: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
}

export default function StatusBadge({ status, text, className }: StatusBadgeProps) {
  const displayText =
    text ||
    (status === 'success'
      ? '良好'
      : status === 'warning'
      ? '需关注'
      : status === 'danger'
      ? '高风险'
      : status === 'info'
      ? '信息'
      : '正常')

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border',
        config[status],
        className
      )}
    >
      {displayText}
    </span>
  )
}
