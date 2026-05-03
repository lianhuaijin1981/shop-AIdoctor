import { Inbox, Plus } from 'lucide-react'
import { cn } from '../lib/utils'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export default function EmptyState({
  title = '暂无数据',
  description = '上传数据或开始诊断后，结果将显示在这里',
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      <div className="w-14 h-14 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
        <Inbox className="w-6 h-6 text-slate-500" />
      </div>
      <h3 className="text-sm font-medium text-slate-400 mb-1">{title}</h3>
      <p className="text-xs text-slate-600 max-w-xs">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 flex items-center gap-1.5 px-4 py-2 rounded-md bg-amber-500/10 text-amber-400 text-sm hover:bg-amber-500/20 transition-colors border border-amber-500/20"
        >
          <Plus className="w-4 h-4" />
          {actionLabel}
        </button>
      )}
    </div>
  )
}
