import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import {
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Shield,
  Scale,
  MessageSquare,
  Download,
  FileDown,
  Sparkles,
  Building2,
  AlertOctagon,
  FileCheck,
  GripVertical,
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '../components/ui/accordion'
import LoadingState from '../components/LoadingState'
import StatusBadge from '../components/StatusBadge'
import { aiService } from '../services/aiService'
import { useDiagnosisStore } from '../stores/useDiagnosisStore'
import type { ContractInput, Clause } from '../types'

const contractSteps = ['解析合同文本...', '提取关键条款...', '识别风险点...', '生成建议...']

function getRiskLevelColor(level: string) {
  if (level === 'high') return 'text-rose-400 bg-rose-500/10 border-rose-500/30'
  if (level === 'medium') return 'text-amber-400 bg-amber-500/10 border-amber-500/30'
  if (level === 'low') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
  return 'text-slate-400 bg-slate-500/10 border-slate-500/30'
}

function getRiskDot(level: string) {
  if (level === 'high') return '🔴'
  if (level === 'medium') return '🟡'
  if (level === 'low') return '🟢'
  return '⚪'
}

function getRiskText(level: string) {
  if (level === 'high') return '高风险'
  if (level === 'medium') return '中风险'
  if (level === 'low') return '低风险'
  return '无风险'
}

const mockPages = [
  {
    page: 1,
    title: '房屋租赁合同',
    clauses: [
      { id: '1', title: '租赁期限', content: '租赁期限为3年，自2024年1月1日起至2026年12月31日止。', type: '期限' as const, riskLevel: 'medium' as const, explanation: '3年租期偏短' },
      { id: '2', title: '租金及支付方式', content: '月租金8000元，按季度预付，押金为2个月租金。', type: '租金' as const, riskLevel: 'low' as const, explanation: '季度预付增加资金压力' },
    ],
  },
  {
    page: 2,
    title: '租金递增与装修',
    clauses: [
      { id: '3', title: '租金递增', content: '第二年租金递增8%，第三年递增10%。', type: '租金' as const, riskLevel: 'high' as const, explanation: '递增幅度过高' },
      { id: '4', title: '装修条款', content: '承租人装修需书面同意，退租时不可拆除固定装修。', type: '装修' as const, riskLevel: 'medium' as const, explanation: '装修投入无法回收' },
    ],
  },
  {
    page: 3,
    title: '转让与违约',
    clauses: [
      { id: '5', title: '转让限制', content: '未经出租人书面同意，承租人不得转租、分租或转让经营权。', type: '转让' as const, riskLevel: 'medium' as const, explanation: '限制过严' },
      { id: '6', title: '违约责任', content: '承租人逾期支付租金超过15日，出租人有权解除合同并没收押金。', type: '违约责任' as const, riskLevel: 'high' as const, explanation: '违约门槛过低' },
    ],
  },
]

export default function ContractPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [contractResult, setContractResult] = useDiagnosisStore((s) => [s.contractResult, s.setContractResult])
  const isAnalyzing = useDiagnosisStore((s) => s.isAnalyzing)
  const setIsAnalyzing = useDiagnosisStore((s) => s.setIsAnalyzing)
  const [loadingStep, setLoadingStep] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)

  async function handleAnalyze() {
    setIsAnalyzing(true)
    setLoadingStep(0)
    setLoadingProgress(0)

    // Simulate progressive loading steps
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= 3) return prev
        return prev + 1
      })
      setLoadingProgress((prev) => Math.min(prev + 25, 100))
    }, 600)

    const input: ContractInput = {
      contractType: 'lease',
      contractText: 'mock contract text',
      monthlyRent: 8000,
      area: 30,
      contractTerm: 3,
    }

    const result = await aiService.analyzeContract(input)
    clearInterval(stepInterval)
    setLoadingStep(3)
    setLoadingProgress(100)
    setContractResult(result)
    setIsAnalyzing(false)
  }

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      setFileName(files[0].name)
    }
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setFileName(files[0].name)
    }
  }, [])

  const hasResult = !!contractResult

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-100">AI合同/租约审核</h2>
          <p className="text-sm text-slate-500 mt-1">
            上传合同文本，AI逐条分析条款风险，标记高风险项，提供谈判话术建议
          </p>
        </div>
        {hasResult && (
          <StatusBadge
            status={contractResult!.overallScore >= 70 ? 'warning' : 'danger'}
            text={`合同评分 ${contractResult!.overallScore}`}
          />
        )}
      </div>

      {/* Main Layout: Left 45% + Right 55% */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left — Upload & Document View (45%) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Upload Area */}
          {!fileName ? (
            <Card
              className={cn(
                'bg-slate-900 border-dashed border-2 transition-colors',
                isDragging ? 'border-amber-500 bg-amber-500/5' : 'border-slate-700'
              )}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                  <Upload className="w-7 h-7 text-slate-500" />
                </div>
                <p className="text-sm font-medium text-slate-300 mb-1">拖拽合同文件到此处</p>
                <p className="text-xs text-slate-500 mb-4">支持 PDF / Word / 图片格式</p>
                <label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.png,.jpg"
                    className="hidden"
                    onChange={handleFileInput}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                    onClick={() => {}}
                  >
                    选择文件
                  </Button>
                </label>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-amber-500" />
                    <div>
                      <CardTitle className="text-base text-slate-100">{fileName}</CardTitle>
                      <CardDescription className="text-slate-500">已上传，共3页</CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-500 hover:text-slate-300"
                    onClick={() => setFileName(null)}
                  >
                    移除
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {/* Mock PDF Pages */}
                {mockPages.map((page) => (
                  <motion.div
                    key={page.page}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: page.page * 0.1 }}
                    className="bg-slate-800/50 border border-slate-700 rounded-lg p-3"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">
                        第{page.page}页
                      </span>
                      <span className="text-xs text-slate-400">{page.title}</span>
                    </div>
                    <div className="space-y-2">
                      {page.clauses.map((clause: Clause) => (
                        <div
                          key={clause.id}
                          className={cn(
                            'rounded-md p-2 text-xs border',
                            clause.riskLevel === 'high'
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                              : clause.riskLevel === 'medium'
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                              : 'bg-emerald-500/5 border-emerald-500/20 text-slate-400'
                          )}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span>{getRiskDot(clause.riskLevel)}</span>
                            <span className="font-medium">{clause.title}</span>
                          </div>
                          <p className="opacity-80">{clause.content}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </CardContent>
              {!hasResult && !isAnalyzing && (
                <CardFooter className="pt-0">
                  <Button
                    className="w-full bg-amber-500 text-slate-950 hover:bg-amber-400"
                    onClick={handleAnalyze}
                  >
                    <Sparkles className="w-4 h-4 mr-1.5" />
                    开始AI审核
                  </Button>
                </CardFooter>
              )}
            </Card>
          )}
        </div>

        {/* Right — Analysis Results (55%) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Loading State */}
          {isAnalyzing && (
            <LoadingState
              steps={contractSteps}
              currentStep={loadingStep}
              progress={loadingProgress}
              className="bg-slate-900 border border-slate-800 rounded-lg"
            />
          )}

          {/* Results */}
          {hasResult && !isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {/* 1. Risk Summary Card */}
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-amber-500" />
                    风险总览
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <AlertOctagon className="w-5 h-5 text-rose-500" />
                      <span className="text-lg font-bold text-rose-400">
                        {contractResult!.risks.filter((r) => r.severity === 'high').length}
                      </span>
                      <span className="text-sm text-slate-500">处高风险</span>
                    </div>
                    <div className="w-px h-6 bg-slate-800" />
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      <span className="text-lg font-bold text-amber-400">
                        {contractResult!.risks.filter((r) => r.severity === 'medium').length}
                      </span>
                      <span className="text-sm text-slate-500">处中风险</span>
                    </div>
                    <div className="w-px h-6 bg-slate-800" />
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span className="text-lg font-bold text-emerald-400">
                        {contractResult!.clauses.filter((c) => c.riskLevel === 'low' || c.riskLevel === 'none').length}
                      </span>
                      <span className="text-sm text-slate-500">项正常</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {contractResult!.risks.map((risk) => (
                      <Badge
                        key={risk.id}
                        variant="outline"
                        className={
                          risk.severity === 'high'
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        }
                      >
                        {risk.severity === 'high' ? '🔴' : '🟡'} {risk.title}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 2. Extracted Terms Table */}
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-amber-500" />
                    条款风险明细
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-slate-800 hover:bg-transparent">
                          <TableHead className="text-slate-500">条款</TableHead>
                          <TableHead className="text-slate-500">内容</TableHead>
                          <TableHead className="text-slate-500">风险等级</TableHead>
                          <TableHead className="text-slate-500">建议</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {contractResult!.clauses
                          .filter((c) => c.riskLevel !== 'none')
                          .map((clause) => (
                            <TableRow key={clause.id} className="border-slate-800 hover:bg-slate-800/50">
                              <TableCell className="text-slate-300 font-medium whitespace-nowrap">
                                {clause.title}
                              </TableCell>
                              <TableCell className="text-slate-400 max-w-[200px] truncate">
                                {clause.content}
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className={getRiskLevelColor(clause.riskLevel)}>
                                  {getRiskText(clause.riskLevel)}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-slate-400 text-xs max-w-[240px]">
                                {clause.explanation}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* 3. Rent Comparison Card */}
              {contractResult!.rentComparison && (
                <Card className="bg-slate-900 border-slate-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-amber-500" />
                      租金对比分析
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                      <div className="text-center px-4 py-2 bg-slate-800/50 rounded-lg">
                        <p className="text-xs text-slate-500">当前租金</p>
                        <p className="text-lg font-bold text-slate-200">
                          ¥{contractResult!.rentComparison.monthlyRent.toLocaleString()}/月
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-600 hidden sm:block" />
                      <div className="text-center px-4 py-2 bg-slate-800/50 rounded-lg">
                        <p className="text-xs text-slate-500">周边均价</p>
                        <p className="text-lg font-bold text-slate-200">
                          ¥{(contractResult!.rentComparison.marketAvg * contractResult!.rentComparison.area).toLocaleString()}/月
                        </p>
                      </div>
                      <div className="text-center px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                        <p className="text-xs text-amber-500">差异</p>
                        <p className="text-lg font-bold text-amber-400">
                          偏高{contractResult!.rentComparison.diffPercent}%
                        </p>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={160}>
                      <BarChart
                        data={[
                          {
                            name: '当前租金',
                            value: contractResult!.rentComparison.monthlyRent,
                            color: '#f59e0b',
                          },
                          {
                            name: '周边均价',
                            value: contractResult!.rentComparison.marketAvg * contractResult!.rentComparison.area,
                            color: '#64748b',
                          },
                        ]}
                        layout="vertical"
                        margin={{ top: 0, right: 20, left: 60, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis type="number" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
                        <YAxis
                          dataKey="name"
                          type="category"
                          stroke="#475569"
                          tick={{ fill: '#94a3b8', fontSize: 12 }}
                          width={60}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            border: '1px solid #1e293b',
                            borderRadius: '8px',
                            color: '#f1f5f9',
                          }}
                          formatter={(value: number) => [`¥${value.toLocaleString()}`, '']}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={28}>
                          {[
                            { name: '当前租金', value: contractResult!.rentComparison.monthlyRent, color: '#f59e0b' },
                            { name: '周边均价', value: contractResult!.rentComparison.marketAvg * contractResult!.rentComparison.area, color: '#64748b' },
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-slate-500 mt-2">
                      {contractResult!.rentComparison.verdict}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* 4. Negotiation Script */}
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-amber-500" />
                    谈判话术建议
                  </CardTitle>
                  <CardDescription className="text-slate-500">
                    基于风险条款生成的针对性谈判策略
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="space-y-2">
                    {contractResult!.negotiationTips.map((tip) => (
                      <AccordionItem
                        key={tip.id}
                        value={tip.id}
                        className="border border-slate-800 rounded-lg px-3 data-[state=open]:bg-slate-800/30"
                      >
                        <AccordionTrigger className="text-sm hover:no-underline py-3">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-slate-600 shrink-0" />
                            <span className="text-slate-300">{tip.title}</span>
                            <Badge
                              variant="outline"
                              className={
                                tip.priority === 'high'
                                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 text-[10px]'
                                  : 'bg-amber-500/10 text-amber-400 border-amber-500/30 text-[10px]'
                              }
                            >
                              {tip.priority === 'high' ? '优先' : '建议'}
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2 pb-2">
                            <p className="text-xs text-slate-500">{tip.content}</p>
                            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-3">
                              <p className="text-xs text-slate-500 mb-1">参考话术</p>
                              <p className="text-sm text-slate-300 italic leading-relaxed">{tip.script}</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              {/* 5. Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:text-slate-100 hover:bg-slate-800"
                >
                  <FileDown className="w-4 h-4 mr-1.5" />
                  导出风险报告
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:text-slate-100 hover:bg-slate-800"
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  生成谈判话术PDF
                </Button>
              </div>

              {/* Summary */}
              {contractResult!.summary && (
                <Card className="bg-slate-900 border-slate-800">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Scale className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-slate-200">AI审核总结</p>
                        <p className="text-sm text-slate-500 mt-1">{contractResult!.summary}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}

          {!hasResult && !isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-16 text-slate-600">
              <FileText className="w-12 h-12 mb-4 text-slate-700" />
              <p className="text-sm">上传合同文件并点击「开始AI审核」进行分析</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
