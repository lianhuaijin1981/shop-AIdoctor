import { useMemo } from 'react'
import { useNavigate } from 'react-router'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  MapPin,
  Activity,
  Layers,
  PackageSearch,
  Users,
  FileText,
  ClipboardList,
  Bot,
  TrendingUp,
  Clock,
  ChevronRight,
  Sparkles,
  BarChart3,
  AlertTriangle,
} from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'
import DataCard from '../components/DataCard'
import AIChatPanel from '../components/AIChatPanel'
import { formatDate } from '../utils/formatters'
import { cn } from '../lib/utils'

const trendData = [
  { month: '1月', score: 68 },
  { month: '2月', score: 70 },
  { month: '3月', score: 72 },
  { month: '4月', score: 75 },
]

const moduleCards = [
  { id: 'location', name: '选址评估', icon: MapPin, path: '/location', score: 82, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { id: 'health', name: '经营诊断', icon: Activity, path: '/health', score: 74, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  { id: 'shelf', name: '货架陈列', icon: Layers, path: '/shelf', score: 71, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  { id: 'product', name: '选品优化', icon: PackageSearch, path: '/product', score: 76, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { id: 'customer', name: '客群分析', icon: Users, path: '/customer', score: 79, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { id: 'contract', name: '合同审核', icon: FileText, path: '/contract', score: 68, color: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
  { id: 'report', name: '诊断报告', icon: ClipboardList, path: '/report', score: 75, color: 'bg-sky-500/10 text-sky-400 border-sky-500/20' },
  { id: 'assistant', name: 'AI助手', icon: Bot, path: '/assistant', score: null, color: 'bg-violet-500/10 text-violet-400 border-violet-500/20' },
]

const activities = [
  { id: '1', title: '完成经营诊断分析', module: '经营诊断', score: 74, time: '2小时前', type: 'success' },
  { id: '2', title: '发现货架缺货3项', module: '货架陈列', score: null, time: '昨天', type: 'warning' },
  { id: '3', title: '生成诊断报告', module: '诊断报告', score: 75, time: '昨天', type: 'info' },
  { id: '4', title: '完成合同风险审核', module: '合同审核', score: 68, time: '3天前', type: 'warning' },
  { id: '5', title: '完成选址评估', module: '选址评估', score: 82, time: '5天前', type: 'success' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const storeName = useAppStore((s) => s.storeName)

  const avgScore = useMemo(() => {
    const scores = moduleCards.filter((m) => m.score !== null).map((m) => m.score!)
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  }, [])

  const pendingIssues = 7
  const monthReports = 3

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">欢迎回来，{storeName}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{formatDate(new Date())} · 今日有 {pendingIssues} 项待处理</p>
        </div>
        <button
          onClick={() => navigate('/app/report')}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-amber-500 text-slate-950 text-sm font-medium hover:bg-amber-400 transition-colors"
        >
          <BarChart3 className="w-4 h-4" />
          查看诊断报告
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <DataCard title="今日诊断数" value={5} change={25} changeLabel="较昨日" />
        <DataCard title="平均评分" value={avgScore} unit="分" change={-2.3} changeLabel="较上月" />
        <DataCard
          title="待处理问题"
          value={pendingIssues}
          change={12}
          changeLabel="较上周"
          icon={<AlertTriangle className="w-4 h-4 text-amber-400" />}
        />
        <DataCard title="本月报告" value={monthReports} change={0} changeLabel="较上月" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Module Cards + Trend */}
        <div className="lg:col-span-2 space-y-6">
          {/* Module Quick Access */}
          <div>
            <h3 className="text-sm font-medium text-slate-400 mb-3">模块快捷入口</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {moduleCards.map((m) => (
                <button
                  key={m.id}
                  onClick={() => navigate(m.path)}
                  className={cn(
                    'group relative flex flex-col items-start gap-2 p-4 rounded-lg border transition-all hover:scale-[1.02] hover:shadow-lg text-left',
                    m.color
                  )}
                >
                  <m.icon className="w-5 h-5" />
                  <div>
                    <div className="text-sm font-medium">{m.name}</div>
                    {m.score !== null && (
                      <div className="text-xs mt-0.5 opacity-70">
                        评分 {m.score}
                      </div>
                    )}
                  </div>
                  <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-400">月度评分趋势</h3>
              <div className="flex items-center gap-1 text-xs text-emerald-400">
                <TrendingUp className="w-3 h-3" />
                +7.3%
              </div>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[60, 85]} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #1e293b',
                      borderRadius: '8px',
                      color: '#e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#f59e0b"
                    fill="url(#scoreGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
            <h3 className="text-sm font-medium text-slate-400 mb-3">最近诊断活动</h3>
            <div className="space-y-2">
              {activities.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between p-3 rounded-md bg-slate-950/50 hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full shrink-0',
                        a.type === 'success' && 'bg-emerald-500',
                        a.type === 'warning' && 'bg-amber-500',
                        a.type === 'info' && 'bg-sky-500'
                      )}
                    />
                    <div>
                      <div className="text-sm text-slate-200">{a.title}</div>
                      <div className="text-xs text-slate-500">{a.module}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    {a.score !== null && (
                      <div className="text-sm font-medium text-slate-300">{a.score} 分</div>
                    )}
                    <div className="flex items-center gap-1 text-xs text-slate-600">
                      <Clock className="w-3 h-3" />
                      {a.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: AI Chat */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-amber-400">AI 智能助手</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              我可以帮你诊断选址、经营、货架、选品、客群、合同等问题。随时向我提问，获取专业建议。
            </p>
          </div>
          <AIChatPanel mini />
        </div>
      </div>
    </div>
  )
}
