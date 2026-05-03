import { AreaChart, Area, ResponsiveContainer } from 'recharts'
import { cn } from '../lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  sparklineData: { value: number }[]
  color?: string
  className?: string
}

export default function MetricCard({ title, value, sparklineData, color = '#f59e0b', className }: MetricCardProps) {
  return (
    <div className={cn('bg-slate-900 border border-slate-800 rounded-lg p-4', className)}>
      <div className="text-xs text-slate-500 font-medium mb-1">{title}</div>
      <div className="text-xl font-bold text-slate-100 mb-2">{value}</div>
      <div className="h-10 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparklineData}>
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              fill={color}
              fillOpacity={0.15}
              strokeWidth={1.5}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
