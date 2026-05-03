import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  AlertCircle,
  Star,
  CalendarDays,
  MessageCircle,
  User,
  Bot,
  BarChart3,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'
import ScoreRing from '@/components/ScoreRing'
import LoadingState from '@/components/LoadingState'
import VoiceInput from '@/components/VoiceInput'
import { useHealthStore } from '@/stores/useHealthStore'
import { aiService } from '@/services/aiService'
import { cn } from '@/lib/utils'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import type { HealthResult } from '@/types'

const HEALTH_STEPS = [
  '分析经营数据...',
  '识别异常指标...',
  '定位根本原因...',
  '生成优化方案...',
]

const STORE_TYPES = ['便利店', '小超市', '餐饮店', '生鲜店', '其他']

function StarRating({ score }: { score: number }) {
  const stars = Math.ceil(score / 20)
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            'w-3.5 h-3.5',
            i <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
          )}
        />
      ))}
    </div>
  )
}

const MOCK_CONVERSATION = [
  { role: 'ai', text: '这种情况持续多久了？' },
  { role: 'user', text: '大概有两三周了，从对面新开了一家零食店之后。' },
  { role: 'ai', text: '哪个时段生意最差？' },
  { role: 'user', text: '下午放学时段，以前学生很多，现在都被分流了。' },
  { role: 'ai', text: '周边500米内有几家同类店铺？' },
  { role: 'user', text: '算上新的有4家，竞争很激烈。' },
]

function groupActionsByDeadline(items: HealthResult['actionPlan']['items']) {
  const short = items.filter((i) => i.deadline.includes('14') || i.deadline.includes('30'))
  const medium = items.filter((i) => i.deadline.includes('45') || i.deadline.includes('60'))
  const long = items.filter((i) => !short.includes(i) && !medium.includes(i))
  return { short, medium, long }
}

export default function HealthPage() {
  const store = useHealthStore()
  const { input, result, isAnalyzing, setInput, setResult, setIsAnalyzing } = store

  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [quickText, setQuickText] = useState('')
  const [problemDesc, setProblemDesc] = useState('')
  const [storeType, setStoreType] = useState('便利店')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startDiagnosis = useCallback(async () => {
    setIsAnalyzing(true)
    setResult(null)
    setCurrentStep(0)
    setProgress(0)

    const stepDuration = 2000 / HEALTH_STEPS.length

    intervalRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1
        if (next >= HEALTH_STEPS.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          return prev
        }
        setProgress(Math.round((next / HEALTH_STEPS.length) * 100))
        return next
      })
    }, stepDuration)

    try {
      const data = await aiService.diagnoseHealth({
        ...input,
        quickText: quickText || undefined,
        problemDesc: problemDesc || undefined,
        storeType,
      } as any)
      if (intervalRef.current) clearInterval(intervalRef.current)
      setProgress(100)
      setCurrentStep(HEALTH_STEPS.length - 1)
      setResult(data)
    } catch (err) {
      if (intervalRef.current) clearInterval(intervalRef.current)
    } finally {
      setIsAnalyzing(false)
    }
  }, [input, quickText, problemDesc, storeType, setIsAnalyzing, setResult])

  const handleVoice = (text: string) => {
    setQuickText(text)
  }

  const metricStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-emerald-400'
      case 'warning': return 'text-amber-400'
      case 'danger': return 'text-rose-400'
      default: return 'text-slate-400'
    }
  }

  const metricStatusBg = (status: string) => {
    switch (status) {
      case 'good': return 'bg-emerald-500/10 border-emerald-500/20'
      case 'warning': return 'bg-amber-500/10 border-amber-500/20'
      case 'danger': return 'bg-rose-500/10 border-rose-500/20'
      default: return 'bg-slate-800 border-slate-700'
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full min-h-[calc(100vh-120px)]">
      {/* Left Panel — Input */}
      <div className="w-full lg:w-[40%] flex flex-col gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-emerald-400" />
            </div>
            <h2 className="text-lg font-semibold text-slate-100">AI经营健康诊断</h2>
          </div>

          {/* Quick diagnosis */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">快速诊断 — 最近生意如何？</label>
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex flex-col items-center gap-3">
              <VoiceInput onTranscript={handleVoice} />
              {quickText && (
                <div className="w-full text-sm text-slate-300 bg-slate-900 rounded-md px-3 py-2 border border-slate-800">
                  {quickText}
                </div>
              )}
            </div>
          </div>

          {/* Detailed form */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">门店类型</label>
              <Select value={storeType} onValueChange={setStoreType}>
                <SelectTrigger className="bg-slate-950 border-slate-700 text-slate-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
                  {STORE_TYPES.map((t) => (
                    <SelectItem key={t} value={t} className="focus:bg-slate-800 focus:text-slate-100">
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">月营业额 (¥)</label>
                <Input
                  type="number"
                  placeholder="68000"
                  value={input.monthlyRevenue || ''}
                  onChange={(e) => setInput({ monthlyRevenue: Number(e.target.value) })}
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">月租金 (¥)</label>
                <Input
                  type="number"
                  placeholder="8000"
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">毛利率 (%)</label>
                <Input
                  type="number"
                  placeholder="28.5"
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">店铺面积 (㎡)</label>
                <Input
                  type="number"
                  placeholder="30"
                  value={input.area || ''}
                  onChange={(e) => setInput({ area: Number(e.target.value) })}
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">员工人数</label>
                <Input
                  type="number"
                  placeholder="2"
                  value={input.staffCount || ''}
                  onChange={(e) => setInput({ staffCount: Number(e.target.value) })}
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">日均客流</label>
                <Input
                  type="number"
                  placeholder="120"
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">损耗率 (%)</label>
                <Input
                  type="number"
                  placeholder="3.2"
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">经营问题描述</label>
              <Textarea
                placeholder="描述最近遇到的问题，如：最近营业额下降20%..."
                value={problemDesc}
                onChange={(e) => setProblemDesc(e.target.value)}
                className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 min-h-[80px]"
              />
            </div>
          </div>

          <Button
            onClick={startDiagnosis}
            disabled={isAnalyzing}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold h-10"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                诊断中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                开始诊断
              </span>
            )}
          </Button>
        </motion.div>
      </div>

      {/* Right Panel — Results */}
      <div className="w-full lg:w-[60%] flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {!result && !isAnalyzing && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex items-center justify-center"
            >
              <Empty className="border-slate-800 bg-slate-900/50 w-full h-full min-h-[400px]">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <BarChart3 className="w-6 h-6 text-slate-500" />
                  </EmptyMedia>
                  <EmptyTitle className="text-slate-300">等待经营诊断</EmptyTitle>
                  <EmptyDescription>
                    在左侧面板输入经营数据或语音描述问题，AI将分析经营健康度、识别异常指标并生成优化方案。
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </motion.div>
          )}

          {isAnalyzing && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex items-center justify-center bg-slate-900 border border-slate-800 rounded-xl"
            >
              <LoadingState
                steps={HEALTH_STEPS}
                currentStep={currentStep}
                progress={progress}
              />
            </motion.div>
          )}

          {result && !isAnalyzing && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4"
            >
              {/* Health Score */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <ScoreRing score={result.overallScore} size={140} strokeWidth={12} />
                    <span className="text-xs text-slate-500">经营健康评分</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-100 mb-1">
                      综合评分{' '}
                      <span
                        className={cn(
                          result.overallScore >= 80
                            ? 'text-emerald-400'
                            : result.overallScore >= 60
                            ? 'text-amber-400'
                            : 'text-rose-400'
                        )}
                      >
                        {result.overallScore}
                      </span>{' '}
                      分
                    </h3>
                    <p className="text-sm text-slate-500 mb-3">{result.summary}</p>
                  </div>
                </div>
              </div>

              {/* Dimension Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {result.dimensions.map((dim, i) => (
                  <motion.div
                    key={dim.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center gap-2"
                  >
                    <span className="text-xs text-slate-400">{dim.name}</span>
                    <StarRating score={dim.score} />
                    <span
                      className={cn(
                        'text-lg font-bold',
                        dim.score >= 80
                          ? 'text-emerald-400'
                          : dim.score >= 60
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      )}
                    >
                      {dim.score}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Problem Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.problems.slice(0, 2).map((problem, i) => (
                  <motion.div
                    key={problem.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className={cn(
                      'rounded-xl p-5 border',
                      problem.severity === 'high'
                        ? 'bg-rose-950/20 border-rose-500/20'
                        : 'bg-amber-950/20 border-amber-500/20'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {problem.severity === 'high' ? (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                      )}
                      <Badge
                        className={cn(
                          problem.severity === 'high'
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        )}
                      >
                        {problem.severity === 'high' ? '核心问题' : '次要问题'}
                      </Badge>
                      <span className="text-xs text-slate-500 ml-auto">{problem.category}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-100 mb-1">{problem.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-2">
                      {problem.description}
                    </p>
                    <p
                      className={cn(
                        'text-xs font-medium',
                        problem.severity === 'high' ? 'text-rose-400' : 'text-amber-400'
                      )}
                    >
                      影响：{problem.impact}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Metrics Table + BarChart */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-sky-400" />
                  <h3 className="text-sm font-semibold text-slate-100">关键指标对比</h3>
                  <span className="text-xs text-slate-500 ml-auto">实际值 vs 行业均值</span>
                </div>

                <div className="h-48 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={result.metrics.map((m) => ({
                        name: m.name,
                        实际值: m.value,
                        行业均值: m.benchmark,
                        status: m.status,
                      }))}
                      barGap={4}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          border: '1px solid #1e293b',
                          borderRadius: '8px',
                          color: '#e2e8f0',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                      <Bar dataKey="实际值" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={24} />
                      <Bar dataKey="行业均值" fill="#334155" radius={[4, 4, 0, 0]} maxBarSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-lg border border-slate-800 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-800 hover:bg-transparent">
                        <TableHead className="text-slate-400">指标</TableHead>
                        <TableHead className="text-slate-400">实际值</TableHead>
                        <TableHead className="text-slate-400">行业均值</TableHead>
                        <TableHead className="text-slate-400">趋势</TableHead>
                        <TableHead className="text-slate-400">状态</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {result.metrics.map((m, i) => (
                        <TableRow key={i} className="border-slate-800">
                          <TableCell className="text-slate-200 font-medium">{m.name}</TableCell>
                          <TableCell className={cn('font-medium', metricStatusColor(m.status))}>
                            {m.value}
                            {m.unit}
                          </TableCell>
                          <TableCell className="text-slate-400">
                            {m.benchmark}
                            {m.unit}
                          </TableCell>
                          <TableCell>
                            <span
                              className={cn(
                                'text-xs',
                                m.trend > 0 ? 'text-emerald-400' : 'text-rose-400'
                              )}
                            >
                              {m.trend > 0 ? '+' : ''}
                              {m.trend}%
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={cn(
                                'text-[10px]',
                                metricStatusBg(m.status),
                                metricStatusColor(m.status)
                              )}
                            >
                              {m.status === 'good'
                                ? '良好'
                                : m.status === 'warning'
                                ? '预警'
                                : '危险'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Action Plan Tabs */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <CalendarDays className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-slate-100">优化行动计划</h3>
                </div>
                <Tabs defaultValue="short" className="w-full">
                  <TabsList className="bg-slate-950 border border-slate-800 w-full mb-3">
                    <TabsTrigger
                      value="short"
                      className="data-[state=active]:bg-amber-500/10 data-[state=active]:text-amber-400 text-slate-400 flex-1"
                    >
                      短期(30天)
                    </TabsTrigger>
                    <TabsTrigger
                      value="medium"
                      className="data-[state=active]:bg-amber-500/10 data-[state=active]:text-amber-400 text-slate-400 flex-1"
                    >
                      中期(60天)
                    </TabsTrigger>
                    <TabsTrigger
                      value="long"
                      className="data-[state=active]:bg-amber-500/10 data-[state=active]:text-amber-400 text-slate-400 flex-1"
                    >
                      长期(90天)
                    </TabsTrigger>
                  </TabsList>
                  {(() => {
                    const grouped = groupActionsByDeadline(result.actionPlan.items)
                    return (
                      <>
                        <TabsContent value="short" className="space-y-2 mt-0">
                          {grouped.short.map((item, i) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="flex items-start gap-3 bg-slate-950 rounded-lg px-3 py-2.5 border border-slate-800"
                            >
                              <span className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-[10px] text-amber-400 font-bold">{i + 1}</span>
                              </span>
                              <div className="flex-1">
                                <p className="text-sm text-slate-200 font-medium">{item.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  期限：{item.deadline} · 预期：{item.expectedImpact}
                                </p>
                              </div>
                              <Badge
                                className={cn(
                                  'text-[10px] shrink-0',
                                  item.priority === 'high'
                                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                    : 'bg-slate-800 text-slate-400 border-slate-700'
                                )}
                              >
                                {item.priority === 'high' ? '高优' : '普通'}
                              </Badge>
                            </motion.div>
                          ))}
                        </TabsContent>
                        <TabsContent value="medium" className="space-y-2 mt-0">
                          {grouped.medium.map((item, i) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="flex items-start gap-3 bg-slate-950 rounded-lg px-3 py-2.5 border border-slate-800"
                            >
                              <span className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-[10px] text-amber-400 font-bold">{i + 1}</span>
                              </span>
                              <div className="flex-1">
                                <p className="text-sm text-slate-200 font-medium">{item.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  期限：{item.deadline} · 预期：{item.expectedImpact}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </TabsContent>
                        <TabsContent value="long" className="space-y-2 mt-0">
                          {grouped.long.map((item, i) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="flex items-start gap-3 bg-slate-950 rounded-lg px-3 py-2.5 border border-slate-800"
                            >
                              <span className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-[10px] text-amber-400 font-bold">{i + 1}</span>
                              </span>
                              <div className="flex-1">
                                <p className="text-sm text-slate-200 font-medium">{item.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  期限：{item.deadline} · 预期：{item.expectedImpact}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </TabsContent>
                      </>
                    )
                  })()}
                </Tabs>
              </div>

              {/* AI Conversation Panel */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <MessageCircle className="w-4 h-4 text-sky-400" />
                  <h3 className="text-sm font-semibold text-slate-100">AI诊断对话</h3>
                </div>
                <div className="space-y-3">
                  {MOCK_CONVERSATION.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.12 }}
                      className={cn(
                        'flex gap-2.5',
                        msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                      )}
                    >
                      <div
                        className={cn(
                          'w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                          msg.role === 'ai'
                            ? 'bg-sky-500/10 text-sky-400'
                            : 'bg-slate-700 text-slate-300'
                        )}
                      >
                        {msg.role === 'ai' ? (
                          <Bot className="w-3.5 h-3.5" />
                        ) : (
                          <User className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div
                        className={cn(
                          'rounded-lg px-3 py-2 max-w-[80%] text-sm leading-relaxed',
                          msg.role === 'ai'
                            ? 'bg-slate-950 border border-slate-800 text-slate-300'
                            : 'bg-slate-800 text-slate-200'
                        )}
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
