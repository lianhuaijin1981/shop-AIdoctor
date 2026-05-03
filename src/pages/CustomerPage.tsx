import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  Calendar,
  Upload,
  Users,
  Clock,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flame,
  Snowflake,
  Target,
  Activity,
  MessageSquare,
  Sparkles,
  Search,
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table'
import { Progress } from '../components/ui/progress'
import LoadingState from '../components/LoadingState'
import StatusBadge from '../components/StatusBadge'
import { aiService } from '../services/aiService'
import { useDiagnosisStore } from '../stores/useDiagnosisStore'
import type { CustomerInput, RFMData, ChurnRiskCustomer } from '../types'

const flowSteps = ['数据整理中...', '客流趋势分析中...', 'RFM模型计算中...', '生成客群画像...']

const datePresets = [
  { label: '本周', days: 7 },
  { label: '本月', days: 30 },
  { label: '本季度', days: 90 },
]

const heatZones = [
  { name: '收银台旁', intensity: 95, icon: 'flame', items: '口香糖、电池、数据线' },
  { name: '饮料冷柜', intensity: 88, icon: 'flame', items: '可乐、矿泉水、红牛' },
  { name: '日用品区', intensity: 35, icon: 'snowflake', items: '牙膏、纸巾、洗发水' },
  { name: '杂志架', intensity: 22, icon: 'snowflake', items: '杂志、漫画、报纸' },
]

function getIntensityColor(intensity: number) {
  if (intensity >= 80) return 'bg-rose-500/80'
  if (intensity >= 60) return 'bg-orange-500/60'
  if (intensity >= 40) return 'bg-amber-500/40'
  if (intensity >= 20) return 'bg-sky-500/30'
  return 'bg-slate-700/30'
}

function getIntensityBorder(intensity: number) {
  if (intensity >= 80) return 'border-rose-500/50'
  if (intensity >= 60) return 'border-orange-500/40'
  if (intensity >= 40) return 'border-amber-500/30'
  if (intensity >= 20) return 'border-sky-500/20'
  return 'border-slate-700'
}

function getRFMQuadrantColor(segment: string) {
  if (segment.includes('价值')) return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
  if (segment.includes('保持')) return 'bg-amber-500/10 border-amber-500/30 text-amber-400'
  if (segment.includes('发展')) return 'bg-sky-500/10 border-sky-500/30 text-sky-400'
  if (segment.includes('挽留') || segment.includes('流失')) return 'bg-rose-500/10 border-rose-500/30 text-rose-400'
  return 'bg-slate-700/30 border-slate-700 text-slate-400'
}

function getRiskBadgeColor(riskLevel: string) {
  if (riskLevel === 'high') return 'bg-rose-500/10 text-rose-400 border-rose-500/30'
  if (riskLevel === 'medium') return 'bg-amber-500/10 text-amber-400 border-amber-500/30'
  return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
}

function getRiskLabel(riskLevel: string) {
  if (riskLevel === 'high') return '高风险'
  if (riskLevel === 'medium') return '中风险'
  return '低风险'
}

export default function CustomerPage() {
  const [datePreset, setDatePreset] = useState('本月')
  const [uploaded, setUploaded] = useState(false)
  const [activeTab, setActiveTab] = useState('flow')
  const [selectedRFM, setSelectedRFM] = useState<RFMData | null>(null)

  const customerResult = useDiagnosisStore((s) => s.customerResult)
  const isAnalyzing = useDiagnosisStore((s) => s.isAnalyzing)
  const setCustomerResult = useDiagnosisStore((s) => s.setCustomerResult)
  const setIsAnalyzing = useDiagnosisStore((s) => s.setIsAnalyzing)

  async function handleAnalyze() {
    setIsAnalyzing(true)
    const input: CustomerInput = {
      storeId: 'store-001',
      dateRange: ['2024-03-01', '2024-04-10'],
    }
    const result = await aiService.analyzeCustomer(input)
    setCustomerResult(result)
    setIsAnalyzing(false)
  }

  function handleUpload() {
    setUploaded(true)
    setTimeout(() => setUploaded(false), 2000)
  }

  const hasResult = !!customerResult

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-100">AI客群行为分析</h2>
          <p className="text-sm text-slate-500 mt-1">
            分析时段客流、RFM分层、流失预警、口碑情感分析，输出客群画像和运营建议
          </p>
        </div>
        {hasResult && (
          <div className="flex items-center gap-2">
            <StatusBadge
              status={customerResult!.overallScore >= 80 ? 'success' : customerResult!.overallScore >= 60 ? 'warning' : 'danger'}
              text={`综合评分 ${customerResult!.overallScore}`}
            />
          </div>
        )}
      </div>

      {/* Top Input Bar */}
      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span className="text-sm text-slate-400">选择分析时段:</span>
            </div>
            <div className="flex gap-1">
              {datePresets.map((preset) => (
                <Button
                  key={preset.label}
                  variant={datePreset === preset.label ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setDatePreset(preset.label)}
                  className={
                    datePreset === preset.label
                      ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                      : 'border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }
                >
                  {preset.label}
                </Button>
              ))}
            </div>
            <div className="w-px h-6 bg-slate-800 mx-1" />
            <Button
              variant="outline"
              size="sm"
              onClick={handleUpload}
              className="border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            >
              <Upload className="w-4 h-4 mr-1.5" />
              {uploaded ? '已上传客流数据' : '上传客流数据'}
            </Button>
            <Button
              size="sm"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-amber-500 text-slate-950 hover:bg-amber-400"
            >
              <Sparkles className="w-4 h-4 mr-1.5" />
              {isAnalyzing ? '分析中...' : '分析客群'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loading */}
      {isAnalyzing && (
        <LoadingState
          steps={flowSteps}
          currentStep={1}
          progress={45}
          className="bg-slate-900 border border-slate-800 rounded-lg"
        />
      )}

      {/* Results Dashboard */}
      {hasResult && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="bg-slate-900 border border-slate-800 p-1 w-full justify-start">
              <TabsTrigger
                value="flow"
                className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-400 text-slate-500"
              >
                <Activity className="w-4 h-4 mr-1.5" />
                客流时段分析
              </TabsTrigger>
              <TabsTrigger
                value="heatmap"
                className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-400 text-slate-500"
              >
                <Flame className="w-4 h-4 mr-1.5" />
                购买路径/热区
              </TabsTrigger>
              <TabsTrigger
                value="rfm"
                className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-400 text-slate-500"
              >
                <Target className="w-4 h-4 mr-1.5" />
                RFM会员分层
              </TabsTrigger>
              <TabsTrigger
                value="churn"
                className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-400 text-slate-500"
              >
                <AlertTriangle className="w-4 h-4 mr-1.5" />
                流失预警+口碑
              </TabsTrigger>
            </TabsList>

            {/* Tab 1 — 客流时段分析 */}
            <TabsContent value="flow" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Flow Chart */}
                <Card className="lg:col-span-2 bg-slate-900 border-slate-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-500" />
                      时段客流分布
                    </CardTitle>
                    <CardDescription className="text-slate-500">
                      工作日 vs 周末各时段客流人数对比
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={280}>
                      <AreaChart data={customerResult!.flowData}>
                        <defs>
                          <linearGradient id="weekdayGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05} />
                          </linearGradient>
                          <linearGradient id="weekendGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.05} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis
                          dataKey="hour"
                          stroke="#475569"
                          tick={{ fill: '#64748b', fontSize: 12 }}
                          tickFormatter={(v) => `${v}时`}
                        />
                        <YAxis
                          stroke="#475569"
                          tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            border: '1px solid #1e293b',
                            borderRadius: '8px',
                            color: '#f1f5f9',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="weekday"
                          stroke="#f59e0b"
                          fill="url(#weekdayGrad)"
                          strokeWidth={2}
                          name="工作日"
                        />
                        <Area
                          type="monotone"
                          dataKey="weekend"
                          stroke="#0ea5e9"
                          fill="url(#weekendGrad)"
                          strokeWidth={2}
                          name="周末"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                    {/* Peak hours */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {customerResult!.peakHours.map((hour) => (
                        <Badge
                          key={hour}
                          variant="outline"
                          className="bg-amber-500/10 text-amber-400 border-amber-500/30"
                        >
                          <Flame className="w-3 h-3 mr-1" />
                          {hour}:00-{hour + 1}:00 高峰
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Insight Cards */}
                <div className="space-y-4">
                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        高峰洞察
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-amber-400">早市高峰 8:00-9:30</p>
                            <p className="text-xs text-slate-500 mt-1">
                              工作日客流120人，建议增加早餐品类（饭团、三明治、豆浆）
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-amber-400">午高峰 12:00-13:00</p>
                            <p className="text-xs text-slate-500 mt-1">
                              时段客流150人，建议增配1名收银员，缩短排队时间
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-amber-400">晚市高峰 17:30-19:00</p>
                            <p className="text-xs text-slate-500 mt-1">
                              建议推出晚餐套餐（便当+饮料组合），提升客单价
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Tab 2 — 购买路径/热区 */}
            <TabsContent value="heatmap" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Floorplan Heatmap */}
                <Card className="lg:col-span-2 bg-slate-900 border-slate-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                      <Search className="w-4 h-4 text-amber-500" />
                      店内热力分布图
                    </CardTitle>
                    <CardDescription className="text-slate-500">
                      基于客流追踪数据的区域热度可视化
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3">
                      {/* Entrance */}
                      <div className="col-span-3 bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-center">
                        <span className="text-xs text-slate-500">入口 / 门厅</span>
                      </div>
                      {/* Heat zones grid */}
                      {heatZones.map((zone) => (
                        <motion.div
                          key={zone.name}
                          whileHover={{ scale: 1.02 }}
                          className={cn(
                            'rounded-lg border p-4 flex flex-col items-center justify-center gap-2 min-h-[120px] cursor-pointer transition-colors',
                            getIntensityColor(zone.intensity),
                            getIntensityBorder(zone.intensity)
                          )}
                        >
                          {zone.icon === 'flame' ? (
                            <Flame className="w-6 h-6 text-rose-400" />
                          ) : (
                            <Snowflake className="w-6 h-6 text-sky-400" />
                          )}
                          <span className="text-sm font-medium text-slate-200">{zone.name}</span>
                          <span className="text-xs text-slate-400">热度 {zone.intensity}%</span>
                        </motion.div>
                      ))}
                      {/* Add filler zones to complete a nice grid */}
                      <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2 min-h-[120px]">
                        <span className="text-xs text-slate-500">零食货架</span>
                        <span className="text-xs text-slate-600">热度 72%</span>
                      </div>
                      <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2 min-h-[120px]">
                        <span className="text-xs text-slate-500">速食区</span>
                        <span className="text-xs text-slate-600">热度 58%</span>
                      </div>
                      <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2 min-h-[120px]">
                        <span className="text-xs text-slate-500">收银台</span>
                        <span className="text-xs text-slate-600">热度 95%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded bg-rose-500/80" />
                        高热区 (80%+)
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded bg-orange-500/60" />
                        中热区 (60-80%)
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded bg-sky-500/30" />
                        冷区 (&lt;40%)
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations */}
                <Card className="bg-slate-900 border-slate-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-sky-500" />
                      冷区优化建议
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="bg-sky-500/5 border border-sky-500/20 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <Snowflake className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-sky-400">日用品区</p>
                          <p className="text-xs text-slate-500 mt-1">
                            热度仅35%，建议将日用品与饮料冷柜相邻陈列，提升连带率
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-sky-500/5 border border-sky-500/20 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <Snowflake className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-sky-400">杂志架</p>
                          <p className="text-xs text-slate-500 mt-1">
                            热度仅22%，建议替换为即时零售高毛利商品（充电宝、数据线）
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <Flame className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-emerald-400">热区商品策略</p>
                          <p className="text-xs text-slate-500 mt-1">
                            收银台旁与饮料冷柜为黄金位置，应全陈列高周转高毛利商品
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tab 3 — RFM会员分层 */}
            <TabsContent value="rfm" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* RFM Quadrant Grid */}
                <Card className="lg:col-span-2 bg-slate-900 border-slate-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                      <Target className="w-4 h-4 text-amber-500" />
                      RFM会员分层矩阵
                    </CardTitle>
                    <CardDescription className="text-slate-500">
                      基于最近消费(R)、消费频率(F)、消费金额(M)的客户价值分层
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {customerResult!.rfmData.map((segment) => (
                        <motion.div
                          key={segment.segment}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedRFM(selectedRFM?.segment === segment.segment ? null : segment)}
                          className={cn(
                            'rounded-lg border p-4 cursor-pointer transition-colors',
                            getRFMQuadrantColor(segment.segment)
                          )}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold">{segment.segment}</span>
                            <ChevronRight className="w-4 h-4 opacity-60" />
                          </div>
                          <div className="flex items-baseline gap-1 mb-1">
                            <span className="text-2xl font-bold">{segment.count}</span>
                            <span className="text-xs opacity-70">人</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={segment.percentage} className="h-1.5 flex-1 bg-slate-800/50" />
                            <span className="text-xs opacity-70">{segment.percentage}%</span>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {segment.characteristics.map((c) => (
                              <span key={c} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950/30 border border-slate-700/30">
                                {c}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Segment Detail */}
                <AnimatePresence mode="wait">
                  {selectedRFM ? (
                    <motion.div
                      key={selectedRFM.segment}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      <Card className="bg-slate-900 border-slate-800 h-full">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base text-slate-100">{selectedRFM.segment}详情</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-slate-800/50 rounded-lg p-2 text-center">
                              <p className="text-xs text-slate-500">平均间隔</p>
                              <p className="text-sm font-semibold text-slate-200">{selectedRFM.avgRecency}天</p>
                            </div>
                            <div className="bg-slate-800/50 rounded-lg p-2 text-center">
                              <p className="text-xs text-slate-500">平均频次</p>
                              <p className="text-sm font-semibold text-slate-200">{selectedRFM.avgFrequency}次</p>
                            </div>
                            <div className="bg-slate-800/50 rounded-lg p-2 text-center">
                              <p className="text-xs text-slate-500">平均消费</p>
                              <p className="text-sm font-semibold text-slate-200">¥{selectedRFM.avgMonetary}</p>
                            </div>
                          </div>
                          <div className="bg-slate-800/30 rounded-lg p-3">
                            <p className="text-xs text-slate-500 mb-1">运营策略</p>
                            <p className="text-sm text-slate-300">{selectedRFM.strategy}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Card className="bg-slate-900 border-slate-800 h-full">
                        <CardContent className="flex flex-col items-center justify-center h-full py-8 text-slate-500">
                          <Target className="w-8 h-8 mb-2 text-slate-700" />
                          <p className="text-sm">点击左侧分层查看详情</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TabsContent>

            {/* Tab 4 — 流失预警+口碑 */}
            <TabsContent value="churn" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Churn Risk List */}
                <Card className="bg-slate-900 border-slate-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                      流失风险客户
                    </CardTitle>
                    <CardDescription className="text-slate-500">
                      基于消费行为变化的流失预警名单
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-slate-800 hover:bg-transparent">
                            <TableHead className="text-slate-500">客户ID</TableHead>
                            <TableHead className="text-slate-500">最后消费</TableHead>
                            <TableHead className="text-slate-500">总消费</TableHead>
                            <TableHead className="text-slate-500">风险等级</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {customerResult!.churnRiskList.map((customer: ChurnRiskCustomer) => (
                            <TableRow key={customer.customerId} className="border-slate-800 hover:bg-slate-800/50">
                              <TableCell className="text-slate-300 font-medium">{customer.customerId}</TableCell>
                              <TableCell className="text-slate-400">{customer.lastVisit}</TableCell>
                              <TableCell className="text-slate-400">¥{customer.totalSpending}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className={getRiskBadgeColor(customer.riskLevel)}>
                                  {getRiskLabel(customer.riskLevel)}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    <div className="mt-4 space-y-2">
                      {customerResult!.churnRiskList
                        .filter((c) => c.riskLevel === 'high')
                        .slice(0, 2)
                        .map((customer) => (
                          <div
                            key={customer.customerId}
                            className="bg-rose-500/5 border border-rose-500/20 rounded-lg p-3"
                          >
                            <div className="flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                              <div>
                                <p className="text-xs text-rose-400 font-medium">
                                  {customer.customerId} — {getRiskLabel(customer.riskLevel)}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5">{customer.reason}</p>
                                <p className="text-xs text-slate-400 mt-1">
                                  建议: {customer.retainSuggestion}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Review Sentiment */}
                <div className="space-y-4">
                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base text-slate-100 flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-amber-500" />
                        口碑情感分析
                      </CardTitle>
                      <CardDescription className="text-slate-500">
                        {customerResult!.reviewAnalysis.platform} · 共{customerResult!.reviewAnalysis.totalReviews}条评价
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Overall Score */}
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <span className="text-3xl font-bold text-amber-400">
                            {customerResult!.reviewAnalysis.avgRating}
                          </span>
                          <span className="text-sm text-slate-500">/5</span>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <ThumbsUp className="w-3 h-3 text-emerald-400" />
                            <Progress value={customerResult!.reviewAnalysis.positiveRatio} className="h-1.5 flex-1 bg-slate-800" />
                            <span className="text-xs text-slate-400 w-8">{customerResult!.reviewAnalysis.positiveRatio}%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <ThumbsDown className="w-3 h-3 text-rose-400" />
                            <Progress value={customerResult!.reviewAnalysis.negativeRatio} className="h-1.5 flex-1 bg-slate-800" />
                            <span className="text-xs text-slate-400 w-8">{customerResult!.reviewAnalysis.negativeRatio}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Keywords */}
                      <div className="flex flex-wrap gap-1.5">
                        {customerResult!.reviewAnalysis.topKeywords.map((kw) => (
                          <Badge
                            key={kw.word}
                            variant="outline"
                            className={
                              kw.sentiment === 'pos'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            }
                          >
                            {kw.word} ({kw.count})
                          </Badge>
                        ))}
                      </div>

                      {/* Recent Reviews */}
                      <div className="space-y-2">
                        <p className="text-xs text-slate-500 font-medium">最新评价</p>
                        {customerResult!.reviewAnalysis.recentReviews.map((review, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-3"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <div className="flex items-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={cn(
                                      'w-3 h-3',
                                      i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                                    )}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-slate-500">{review.date}</span>
                              <Badge
                                variant="outline"
                                className={
                                  review.rating >= 4
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]'
                                    : review.rating >= 3
                                    ? 'bg-slate-500/10 text-slate-400 border-slate-500/30 text-[10px]'
                                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30 text-[10px]'
                                }
                              >
                                {review.rating >= 4 ? '正面' : review.rating >= 3 ? '中性' : '负面'}
                              </Badge>
                            </div>
                            <p className="text-xs text-slate-400">{review.content}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Summary */}
          {customerResult!.summary && (
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-200">AI分析总结</p>
                    <p className="text-sm text-slate-500 mt-1">{customerResult!.summary}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}

      {!hasResult && !isAnalyzing && (
        <div className="flex flex-col items-center justify-center py-16 text-slate-600">
          <Users className="w-12 h-12 mb-4 text-slate-700" />
          <p className="text-sm">选择分析时段并点击「分析客群」开始分析</p>
        </div>
      )}
    </div>
  )
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
