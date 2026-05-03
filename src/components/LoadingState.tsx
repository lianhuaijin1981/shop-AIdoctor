import { Loader2 } from 'lucide-react'
import { cn } from '../lib/utils'

interface LoadingStateProps {
  steps?: string[]
  currentStep?: number
  progress?: number
  className?: string
}

export default function LoadingState({
  steps = ['数据整理中...', 'AI模型分析中...', '生成诊断结果...'],
  currentStep = 0,
  progress = 0,
  className,
}: LoadingStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12', className)}>
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-slate-800" />
        <div
          className="absolute inset-0 rounded-full border-2 border-amber-500 border-t-transparent animate-spin"
          style={{ animationDuration: '1s' }}
        />
        <Loader2 className="absolute inset-0 m-auto w-6 h-6 text-amber-400 animate-spin" style={{ animationDuration: '2s' }} />
      </div>

      <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-amber-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-2 text-center">
        {steps.map((step, i) => (
          <div
            key={i}
            className={cn(
              'flex items-center gap-2 text-sm transition-colors',
              i < currentStep
                ? 'text-emerald-400'
                : i === currentStep
                ? 'text-amber-400'
                : 'text-slate-600'
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded-full flex items-center justify-center text-[10px] border',
                i < currentStep
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : i === currentStep
                  ? 'bg-amber-500/10 border-amber-500/30 animate-pulse'
                  : 'bg-slate-800 border-slate-700'
              )}
            >
              {i < currentStep ? '✓' : i + 1}
            </span>
            <span>{step}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">AI 正在深度分析，请稍候...</p>
    </div>
  )
}
