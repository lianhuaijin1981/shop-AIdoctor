import ScoreRing from './ScoreRing'
import ScoreRadar from './ScoreRadar'
import { cn } from '../lib/utils'

interface AnalysisResultProps {
  score: number
  dimensions?: { name: string; score: number }[]
  children?: React.ReactNode
  className?: string
}

export default function AnalysisResult({ score, dimensions, children, className }: AnalysisResultProps) {
  return (
    <div className={cn('bg-slate-900 border border-slate-800 rounded-lg overflow-hidden', className)}>
      <div className="flex flex-col md:flex-row items-center gap-6 p-6 border-b border-slate-800">
        <ScoreRing score={score} size={140} strokeWidth={12} />
        <div className="flex-1 w-full">
          <h3 className="text-lg font-semibold text-slate-100 mb-1">
            综合评分 <span className="text-amber-400">{score}</span> 分
          </h3>
          <p className="text-sm text-slate-500">
            {score >= 80
              ? '表现优秀，继续保持并寻求突破'
              : score >= 60
              ? '整体良好，存在优化空间'
              : '需要重点关注，建议立即制定改进计划'}
          </p>
          {dimensions && dimensions.length > 0 && (
            <div className="mt-4">
              <ScoreRadar data={dimensions} />
            </div>
          )}
        </div>
      </div>
      {children && <div className="p-6">{children}</div>}
    </div>
  )
}
