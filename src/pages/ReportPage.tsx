import { useState, useRef, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import {
  FileText,
  Download,
  Share2,
  Printer,
  CheckCircle2,
  Circle,
  MapPin,
  HeartPulse,
  LayoutGrid,
  ShoppingCart,
  Users,
  FileCheck,
  TrendingUp,
  ChevronRight,
  Sparkles,
  AlertCircle,
  AlertTriangle,
  Copy,
  ExternalLink,
  Zap,
  Target,
  Clock,
  CheckSquare,
} from 'lucide-react'
import { useDiagnosisStore } from '@/stores/useDiagnosisStore'
import { useAppStore } from '@/stores/useAppStore'
import { mockReportResult } from '@/services/mockData'
import { generateReportPDF, downloadBlob } from '@/services/reportService'
import ScoreRing from '@/components/ScoreRing'
import LoadingState from '@/components/LoadingState'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const modules = [
  { key: 'location', name: '选址评估', icon: MapPin, color: 'text-sky-400' },
  { key: 'health', name: '经营健康度', icon: HeartPulse, color: 'text-emerald-400' },
  { key: 'shelf', name: '货架陈列', icon: LayoutGrid, color: 'text-violet-400' },
  { key: 'product', name: '选品优化', icon: ShoppingCart, color: 'text-amber-400' },
  { key: 'customer', name: '客群分析', icon: Users, color: 'text-rose-400' },
  { key: 'contract', name: '合同审核', icon: FileCheck, color: 'text-cyan-400' },
]

function getScoreLabel(score: number) {
  if (score >= 80) return { label: '优秀', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' }
  if (score >= 65) return { label: '良好', className: 'bg-sky-500/15 text-sky-400 border-sky-500/20' }
  if (score >= 50) return { label: '一般', className: 'bg-amber-500/15 text-amber-400 border-amber-500/20' }
  return { label: '需改善', className: 'bg-rose-500/15 text-rose-400 border-rose-500/20' }
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case 'P0':
      return 'bg-rose-500/15 text-rose-400 border-rose-500/20'
    case 'P1':
      return 'bg-amber-500/15 text-amber-400 border-amber-500/20'
    case 'P2':
      return 'bg-sky-500/15 text-sky-400 border-sky-500/20'
    default:
      return 'bg-slate-500/15 text-slate-400 border-slate-500/20'
  }
}

function getImpactColor(impact: string) {
  if (impact === '高') return 'bg-rose-500/10 text-rose-400'
  if (impact === '中') return 'bg-amber-500/10 text-amber-400'
  return 'bg-sky-500/10 text-sky-400'
}

function getEffortColor(effort: string) {
  if (effort === '低') return 'bg-emerald-500/10 text-emerald-400'
  if (effort === '中') return 'bg-amber-500/10 text-amber-400'
  return 'bg-rose-500/10 text-rose-400'
}

export default function ReportPage() {
  const store = useDiagnosisStore()
  const storeName = useAppStore((s) => s.storeName)
  const [step, setStep] = useState<'select' | 'preview' | 'generating'>('select')
  const [selectedModules, setSelectedModules] = useState<string[]>(modules.map((m) => m.key))
  const [report, setReport] = useState(mockReportResult)
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [checkedActions, setCheckedActions] = useState<Set<string>>(new Set())
  const contentRef = useRef<HTMLDivElement>(null)

  const moduleStatus = useMemo(() => {
    const statusMap: Record<string, { analyzed: boolean; score?: number; result?: unknown }> = {}
    modules.forEach((m) => {
      const result = store[`${m.key}Result` as keyof typeof store]
      statusMap[m.key] = {
        analyzed: !!result,
        score: result ? (result as { overallScore: number }).overallScore : undefined,
        result,
      }
    })
    return statusMap
  }, [store])

  const hasAnyAnalyzed = useMemo(() => Object.values(moduleStatus).some((s) => s.analyzed), [moduleStatus])

  useEffect(() => {
    if (hasAnyAnalyzed) {
      const available = modules.filter((m) => moduleStatus[m.key].analyzed).map((m) => m.key)
      setSelectedModules(available)
    }
  }, [hasAnyAnalyzed, moduleStatus])

  const handleSelectAll = () => {
    const available = modules.filter((m) => moduleStatus[m.key].analyzed).map((m) => m.key)
    if (selectedModules.length === available.length && available.length > 0) {
      setSelectedModules([])
    } else {
      setSelectedModules(available)
    }
  }

  const handleToggleModule = (key: string) => {
    if (!moduleStatus[key].analyzed) return
    setSelectedModules((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  const handleGenerate = async () => {
    if (selectedModules.length === 0) return
    setStep('generating')
    await new Promise((r) => setTimeout(r, 2000))
    const aggregated = {
      ...mockReportResult,
      sections: mockReportResult.sections.filter((s) => selectedModules.includes(s.module)),
      priorities: mockReportResult.priorities.filter((p) => selectedModules.includes(p.module)),
    }
    const avgScore =
      aggregated.sections.length > 0
        ? Math.round(aggregated.sections.reduce((sum, s) => sum + s.score, 0) / aggregated.sections.length)
        : 75
    setReport({ ...aggregated, overallScore: avgScore })
    setStep('preview')
  }

  const handleExportPDF = async () => {
    const blob = await generateReportPDF(report)
    downloadBlob(blob, `诊断报告_${storeName}_${new Date().toISOString().slice(0, 10)}.pdf`)
  }

  const handleExportWeb = () => {
    const html = contentRef.current?.outerHTML || ''
    const fullHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>诊断报告</title></head><body style="background:#0f172a;color:#f1f5f9;padding:24px;font-family:sans-serif;">${html}</body></html>`
    const blob = new Blob([fullHtml], { type: 'text/html' })
    downloadBlob(blob, `诊断报告_${storeName}_${new Date().toISOString().slice(0, 10)}.html`)
  }

  const handlePrint = () => {
    window.print()
  }

  const toggleAction = (id: string) => {
    setCheckedActions((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const reportId = `RPT-${Date.now().toString(36).toUpperCase()}`

  if (step === 'generating') {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <LoadingState
          steps={['聚合模块数据...', 'AI综合分析中...', '生成诊断报告...', '优化排版格式...']}
          currentStep={1}
          progress={65}
        />
      </div>
    )
  }

  return (
    <div className="text-slate-100">
      {/* ========== STEP 1: MODULE SELECTION ========== */}
      <AnimatePresence mode="wait">
        {step === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2 mb-1">
                <FileText className="w-6 h-6 text-amber-400" />
                生成诊断报告
              </h2>
              <p className="text-slate-500 text-sm">
                选择已分析的模块，AI将为您生成一份综合诊断报告，包含评分、问题排序和行动计划。
              </p>
            </div>

            {!hasAnyAnalyzed && (
              <Card className="bg-slate-900 border-slate-800 mb-6">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-slate-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-300 mb-2">暂无模块诊断数据</h3>
                  <p className="text-sm text-slate-500 max-w-md mb-6">
                    请先完成各模块的诊断分析，数据将自动汇总到本报告页面。您可以先使用左侧导航进入各模块进行诊断。
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="border-slate-700 text-slate-300 hover:bg-slate-800"
                      onClick={() => setSelectedModules([])}
                    >
                      使用演示数据预览
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base">模块选择</CardTitle>
                  <CardDescription className="text-slate-500 text-xs mt-1">
                    勾选已分析的模块，系统将聚合数据生成报告
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-700 text-slate-300 hover:bg-slate-800"
                  onClick={handleSelectAll}
                >
                  {selectedModules.length === modules.filter((m) => moduleStatus[m.key].analyzed).length
                    ? '取消全选'
                    : '全选'}
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {modules.map((m) => {
                    const status = moduleStatus[m.key]
                    const Icon = m.icon
                    const isSelected = selectedModules.includes(m.key)
                    return (
                      <div
                        key={m.key}
                        onClick={() => handleToggleModule(m.key)}
                        className={`relative flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-amber-500/5 border-amber-500/30'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                        } ${!status.analyzed ? 'opacity-60 cursor-not-allowed' : ''}`}
                      >
                        <Checkbox
                          checked={isSelected}
                          disabled={!status.analyzed}
                          onCheckedChange={() => handleToggleModule(m.key)}
                          className="mt-0.5"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className={`w-4 h-4 ${m.color}`} />
                            <span className="text-sm font-medium">{m.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            {status.analyzed ? (
                              <>
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">已分析 · {status.score}分</span>
                              </>
                            ) : (
                              <>
                                <Circle className="w-3 h-3 text-slate-600" />
                                <span className="text-slate-500">未分析</span>
                                <a
                                  href={`#/${m.key}`}
                                  className="text-sky-400 hover:underline ml-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  前往分析
                                </a>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                已选 {selectedModules.length} 个模块
                {selectedModules.length > 0 && `，预计报告篇幅 ${selectedModules.length * 2} 页`}
              </span>
              <Button
                onClick={handleGenerate}
                disabled={selectedModules.length === 0}
                className="bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-40"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                生成综合报告
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========== STEP 2: REPORT PREVIEW ========== */}
      <AnimatePresence>
        {step === 'preview' && (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Report Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-1">
                  <FileText className="w-6 h-6 text-amber-400" />
                  门店诊断报告 — {storeName}
                </h2>
                <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                  <span>生成日期：{new Date().toLocaleDateString('zh-CN')}</span>
                  <span className="text-slate-700">|</span>
                  <span>报告编号：{reportId}</span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
                onClick={() => setStep('select')}
              >
                <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
                重新选择
              </Button>
            </div>

            <div className="flex gap-6">
              {/* Sidebar TOC */}
              <div className="hidden lg:block w-56 shrink-0">
                <div className="sticky top-4 bg-slate-900 border border-slate-800 rounded-lg p-4">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    目录导航
                  </h4>
                  <ScrollArea className="h-[calc(100vh-220px)]">
                    <nav className="space-y-1">
                      {[
                        { id: 'profile', label: '基础画像' },
                        { id: 'score', label: '综合评分' },
                        { id: 'modules', label: '各模块评分' },
                        { id: 'priorities', label: '核心问题' },
                        { id: 'plan30', label: '30天行动计划' },
                        { id: 'plan60', label: '60天行动计划' },
                        { id: 'plan90', label: '90天行动计划' },
                        { id: 'benchmark', label: '对标分析' },
                        { id: 'benefits', label: '预期收益' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className="w-full text-left px-3 py-1.5 text-sm rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
                        >
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </ScrollArea>
                </div>
              </div>

              {/* Main Content */}
              <div ref={contentRef} className="flex-1 space-y-8 pb-24">
                {/* Section 1: 基础画像 */}
                <section id="section-profile">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-sky-400" />
                    基础画像
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: '商圈类型', value: '社区+学校复合型', icon: MapPin },
                      { label: '店铺面积', value: '30 ㎡', icon: LayoutGrid },
                      { label: '月租金', value: '¥8,000', icon: FileCheck },
                      { label: '日均客流', value: '~200 人', icon: Users },
                    ].map((item) => {
                      const Icon = item.icon
                      return (
                        <Card key={item.label} className="bg-slate-900 border-slate-800">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Icon className="w-4 h-4 text-slate-500" />
                              <span className="text-xs text-slate-500">{item.label}</span>
                            </div>
                            <p className="text-lg font-semibold text-slate-200">{item.value}</p>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </section>

                {/* Section 2: 综合评分 */}
                <section id="section-score">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-amber-400" />
                    综合评分
                  </h3>
                  <Card className="bg-slate-900 border-slate-800">
                    <CardContent className="p-6 flex flex-col md:flex-row items-center gap-8">
                      <ScoreRing score={report.overallScore} size={160} strokeWidth={12} />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-3xl font-bold">{report.overallScore}</span>
                          <Badge
                            variant="outline"
                            className={`${getScoreLabel(report.overallScore).className} text-sm px-3 py-1`}
                          >
                            {getScoreLabel(report.overallScore).label}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-400 mb-4">
                          该门店综合诊断评分{report.overallScore}分，属于“{getScoreLabel(report.overallScore).label}”级别。
                          核心瓶颈在于库存管理和损耗控制，通过90天行动计划可将评分提升至85分以上。
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {report.sections.map((s) => (
                            <Badge
                              key={s.id}
                              variant="outline"
                              className="bg-slate-950 border-slate-700 text-slate-400"
                            >
                              {s.title} {s.score}分
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Section 3: 各模块评分 */}
                <section id="section-modules">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <BarChart className="w-5 h-5 text-emerald-400" />
                    各模块评分
                  </h3>
                  <Card className="bg-slate-900 border-slate-800">
                    <CardContent className="p-6">
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={report.sections} barSize={36}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis
                              dataKey="title"
                              tick={{ fill: '#94a3b8', fontSize: 12 }}
                              axisLine={{ stroke: '#334155' }}
                              tickLine={false}
                            />
                            <YAxis
                              domain={[0, 100]}
                              tick={{ fill: '#94a3b8', fontSize: 12 }}
                              axisLine={{ stroke: '#334155' }}
                              tickLine={false}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#0f172a',
                                border: '1px solid #334155',
                                borderRadius: '8px',
                                color: '#f1f5f9',
                              }}
                              formatter={(value: number) => [`${value}分`, '评分']}
                            />
                            <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                              {report.sections.map((entry, index) => {
                                const color =
                                  entry.score >= 80
                                    ? '#10b981'
                                    : entry.score >= 60
                                    ? '#f59e0b'
                                    : '#f43f5e'
                                return <Cell key={`cell-${index}`} fill={color} />
                              })}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                {/* Section 4: 核心问题 */}
                <section id="section-priorities">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-rose-400" />
                    核心问题（按优先级排序）
                  </h3>
                  <div className="space-y-3">
                    {report.priorities.map((p, idx) => (
                      <Card key={p.id} className="bg-slate-900 border-slate-800">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className="shrink-0 mt-0.5">
                              {p.priority === 'P0' && <AlertCircle className="w-5 h-5 text-rose-400" />}
                              {p.priority === 'P1' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                              {p.priority === 'P2' && <Zap className="w-5 h-5 text-sky-400" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap mb-2">
                                <Badge variant="outline" className={`${getPriorityColor(p.priority)}`}>
                                  {p.priority}
                                </Badge>
                                <Badge variant="outline" className={`${getImpactColor(p.impact)} border-transparent`}>
                                  影响度:{p.impact}
                                </Badge>
                                <Badge variant="outline" className={`${getEffortColor(p.effort)} border-transparent`}>
                                  投入:{p.effort}
                                </Badge>
                              </div>
                              <p className="text-sm font-medium text-slate-200 mb-1">
                                {idx + 1}. {p.title}
                              </p>
                              <p className="text-xs text-slate-500 mb-2">{p.action}</p>
                              <div className="flex items-center gap-2 text-xs text-slate-500">
                                <Clock className="w-3 h-3" />
                                截止：{p.deadline}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>

                {/* Section 5-7: Action Plans */}
                {report.actionPlan.map((phase) => {
                  const phaseId = phase.days.includes('30')
                    ? 'plan30'
                    : phase.days.includes('60')
                    ? 'plan60'
                    : 'plan90'
                  const phaseColor = phaseId === 'plan30' ? 'text-emerald-400' : phaseId === 'plan60' ? 'text-amber-400' : 'text-sky-400'
                  return (
                    <section key={phase.phase} id={`section-${phaseId}`}>
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <CheckSquare className={`w-5 h-5 ${phaseColor}`} />
                        {phase.phase}
                      </h3>
                      <Card className="bg-slate-900 border-slate-800">
                        <CardContent className="p-0">
                          <div className="divide-y divide-slate-800">
                            {phase.items.map((item, idx) => {
                              const id = `${phaseId}-${idx}`
                              return (
                                <div key={idx} className="p-4 flex items-start gap-3">
                                  <Checkbox
                                    checked={checkedActions.has(id)}
                                    onCheckedChange={() => toggleAction(id)}
                                    className="mt-0.5"
                                  />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-200 mb-1">
                                      {idx + 1}. {item.title}
                                    </p>
                                    <p className="text-xs text-slate-500 mb-1">{item.description}</p>
                                    <Badge variant="outline" className="bg-emerald-500/5 text-emerald-400 border-emerald-500/20 text-xs">
                                      预期：{item.expectedResult}
                                    </Badge>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </CardContent>
                      </Card>
                    </section>
                  )
                })}

                {/* Section 8: 对标分析 */}
                <section id="section-benchmark">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-violet-400" />
                    对标分析 — 与同类优秀门店对比
                  </h3>
                  <Card className="bg-slate-900 border-slate-800">
                    <CardContent className="p-0">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-slate-800 hover:bg-transparent">
                            <TableHead className="text-slate-400">指标</TableHead>
                            <TableHead className="text-slate-400">本店现状</TableHead>
                            <TableHead className="text-slate-400">同类优秀门店</TableHead>
                            <TableHead className="text-slate-400">差距</TableHead>
                            <TableHead className="text-slate-400">提升空间</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[
                            { metric: '毛利率', current: '28.5%', benchmark: '32%', gap: '-3.5%', space: '提升鲜食占比' },
                            { metric: '坪效', current: '2,267元/㎡', benchmark: '2,500元/㎡', gap: '-9.3%', space: '优化陈列与选品' },
                            { metric: '库存周转', current: '8.5次/年', benchmark: '12次/年', gap: '-29%', space: '压缩滞销SKU' },
                            { metric: '会员复购率', current: '62%', benchmark: '70%', gap: '-8%', space: '会员召回活动' },
                            { metric: '损耗率', current: '3.2%', benchmark: '2%', gap: '+1.2%', space: '临期品预警机制' },
                            { metric: '客单价', current: '22元', benchmark: '28元', gap: '-21%', space: '收银台关联销售' },
                          ].map((row, idx) => (
                            <TableRow key={idx} className="border-slate-800 hover:bg-slate-800/50">
                              <TableCell className="text-slate-200 font-medium">{row.metric}</TableCell>
                              <TableCell className="text-slate-300">{row.current}</TableCell>
                              <TableCell className="text-emerald-400">{row.benchmark}</TableCell>
                              <TableCell className="text-rose-400">{row.gap}</TableCell>
                              <TableCell className="text-slate-400">{row.space}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </section>

                {/* Section 9: 预期收益 */}
                <section id="section-benefits">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                    预期收益
                  </h3>
                  <Card className="bg-slate-900 border-slate-800">
                    <CardContent className="p-6">
                      <p className="text-sm text-slate-300 leading-relaxed mb-4">
                        执行本报告建议后预计：
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-slate-950 rounded-lg p-4 border border-slate-800">
                          <div className="text-2xl font-bold text-emerald-400 mb-1">+3~5%</div>
                          <div className="text-xs text-slate-500">毛利率提升</div>
                        </div>
                        <div className="bg-slate-950 rounded-lg p-4 border border-slate-800">
                          <div className="text-2xl font-bold text-amber-400 mb-1">+¥2,000~3,500</div>
                          <div className="text-xs text-slate-500">月利润增加</div>
                        </div>
                        <div className="bg-slate-950 rounded-lg p-4 border border-slate-800">
                          <div className="text-2xl font-bold text-sky-400 mb-1">+8~12人</div>
                          <div className="text-xs text-slate-500">日均客流增长</div>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-4">
                        * 以上为基于同类门店优化案例的估算值，实际效果因执行力度和市场环境而异。
                      </p>
                    </CardContent>
                  </Card>
                </section>
              </div>
            </div>

            {/* Sticky Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-slate-950/90 backdrop-blur border-t border-slate-800 z-40 px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-400">{storeName} · {report.overallScore}分</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800" onClick={handleExportPDF}>
                  <Download className="w-4 h-4 mr-1.5" />
                  导出PDF
                </Button>
                <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800" onClick={handleExportWeb}>
                  <ExternalLink className="w-4 h-4 mr-1.5" />
                  导出网页报告
                </Button>
                <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800" onClick={() => setShowShareDialog(true)}>
                  <Share2 className="w-4 h-4 mr-1.5" />
                  分享报告
                </Button>
                <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800" onClick={handlePrint}>
                  <Printer className="w-4 h-4 mr-1.5" />
                  打印
                </Button>
              </div>
            </div>

            {/* Share Dialog */}
            <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
              <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-slate-100">分享报告</DialogTitle>
                  <DialogDescription className="text-slate-500">
                    复制以下链接发送给他人查看
                  </DialogDescription>
                </DialogHeader>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-400 truncate">
                    {window.location.href}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-700 text-slate-300 hover:bg-slate-800"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href)
                      setShowShareDialog(false)
                    }}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <DialogFooter>
                  <Button onClick={() => setShowShareDialog(false)} variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                    关闭
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
