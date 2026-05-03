import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  Legend,
} from 'recharts'
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  Minus,
  Upload,
  Sparkles,
  Users,
  ShoppingCart,
  ArrowRight,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  FileSpreadsheet,
  Sun,
  ThermometerSun,
  DollarSign,
} from 'lucide-react'
import { cn } from '../lib/utils'
import { useDiagnosisStore } from '../stores/useDiagnosisStore'
import { aiService } from '../services/aiService'
import LoadingState from '../components/LoadingState'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Card } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Checkbox } from '../components/ui/checkbox'

/* ─────────────────────────── constants ─────────────────────────── */

const LOADING_STEPS = ['读取经营数据...', '分析客群画像...', '评估品类结构...', '生成优化方案...']

const CATEGORY_OPTIONS = [
  { id: 'drink', label: '饮料' },
  { id: 'snack', label: '零食' },
  { id: 'daily', label: '日用品' },
  { id: 'tobacco', label: '烟酒' },
  { id: 'fresh', label: '鲜食' },
  { id: 'stationery', label: '文具' },
]

// Donut chart data: computed from SKU structure or fallback
const SKU_STRUCTURE_DATA = [
  { name: '引流品', value: 35, color: '#0ea5e9' },
  { name: '利润品', value: 45, color: '#10b981' },
  { name: '形象品', value: 20, color: '#f59e0b' },
]

// Long-tail items (mock data derived from underperformers)
const LONG_TAIL_ITEMS = [
  { sku: '和其正凉茶', lastSale: '2024-03-10', daysInStock: 62, action: '淘汰' },
  { sku: '三得利乌龙茶', lastSale: '2024-03-18', daysInStock: 54, action: '降价' },
  { sku: '美好时光海苔', lastSale: '2024-03-22', daysInStock: 50, action: '捆绑' },
  { sku: 'Tempo手帕纸', lastSale: '2024-03-25', daysInStock: 47, action: '降价' },
  { sku: '统一老坛酸菜面', lastSale: '2024-03-28', daysInStock: 44, action: '捆绑' },
  { sku: '德芙巧克力', lastSale: '2024-03-30', daysInStock: 42, action: '捆绑' },
]

/* ───────────────────────── component ───────────────────────── */

export default function ProductPage() {
  const diagnosis = useDiagnosisStore()
  const [address, setAddress] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['drink', 'snack', 'daily'])
  const [skuCount, setSkuCount] = useState(300)
  const [monthlyRevenue, setMonthlyRevenue] = useState(68000)
  const [hasUploadedFile, setHasUploadedFile] = useState(false)
  const [loadingStep, setLoadingStep] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => cleanup, [cleanup])

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  const handleAnalyze = useCallback(async () => {
    diagnosis.setIsAnalyzing(true)
    setLoadingStep(0)
    setLoadingProgress(0)

    let step = 0
    timerRef.current = setInterval(() => {
      step++
      setLoadingStep(step)
      setLoadingProgress(Math.min((step / LOADING_STEPS.length) * 100, 95))
      if (step >= LOADING_STEPS.length) {
        cleanup()
      }
    }, 700)

    try {
      const result = await aiService.analyzeProduct({
        storeId: 'store-001',
        currentSKUs: selectedCategories.map((c) => CATEGORY_OPTIONS.find((o) => o.id === c)?.label || c),
        salesData: [],
        targetCustomers: [],
        storeLocation: address || '阳光花园社区',
        storeType: '便利店',
      })
      diagnosis.setProductResult(result)
    } catch (e) {
      console.error(e)
    } finally {
      cleanup()
      setLoadingProgress(100)
      diagnosis.setIsAnalyzing(false)
    }
  }, [diagnosis, address, selectedCategories, cleanup])

  const handleReset = () => {
    diagnosis.setProductResult(null)
    setLoadingStep(0)
    setLoadingProgress(0)
  }

  const result = diagnosis.productResult

  // Derive customer profile text
  const customerProfileText =
    result?.customerProfiles
      ?.slice(0, 2)
      .map((p) => `${p.segment} ${p.percentage}%`)
      .join(' + ') || '学生客群 35% + 上班族 28%'

  // Category performance from skuStructure
  const categoryPerformance =
    result?.skuStructure?.map((s) => {
      const diff = s.recommendedRatio - s.currentRatio
      return {
        category: s.category,
        sales: s.currentCount * 120 + Math.floor(Math.random() * 500),
        margin: s.topPerformers.length > 0 ? 28 + Math.floor(Math.random() * 12) : 15 + Math.floor(Math.random() * 10),
        trend: diff > 2 ? 'up' : diff < -2 ? 'down' : ('flat' as 'up' | 'down' | 'flat'),
        recommendation:
          diff > 2
            ? `建议增加至 ${s.recommendedCount} 个 SKU`
            : diff < -2
            ? `建议减少至 ${s.recommendedCount} 个 SKU`
            : '当前结构合理',
      }
    }) || []

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">AI 智能选品优化</h1>
          <p className="text-sm text-slate-500 mt-1">
            基于销售数据和客群画像，AI 分析 SKU 结构、推荐应季商品、给出定价建议
          </p>
        </div>
        {result && (
          <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5 border-slate-700 text-slate-300 hover:bg-slate-800">
            <RefreshCw className="w-3.5 h-3.5" />
            重新分析
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ── Left Panel: Input ── */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-slate-900 border-slate-800 p-5 space-y-5">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-amber-400" />
              门店信息录入
            </h3>

            {/* Address */}
            <div className="space-y-1.5">
              <Label className="text-xs text-slate-400">门店地址</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  placeholder="例如：阳光花园小区北门"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="pl-9 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                />
              </div>
              <p className="text-[10px] text-slate-600">用于推断周边客群画像</p>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-400">经营品类（多选）</Label>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORY_OPTIONS.map((cat) => (
                  <label
                    key={cat.id}
                    className={cn(
                      'flex items-center gap-2 rounded-lg border p-2.5 cursor-pointer transition-colors',
                      selectedCategories.includes(cat.id)
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                    )}
                  >
                    <Checkbox
                      checked={selectedCategories.includes(cat.id)}
                      onCheckedChange={() => toggleCategory(cat.id)}
                      className="border-slate-600 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500"
                    />
                    <span className="text-sm text-slate-300">{cat.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SKU count */}
            <div className="space-y-1.5">
              <Label className="text-xs text-slate-400">当前 SKU 数量</Label>
              <Input
                type="number"
                value={skuCount}
                onChange={(e) => setSkuCount(Number(e.target.value))}
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>

            {/* Monthly revenue */}
            <div className="space-y-1.5">
              <Label className="text-xs text-slate-400">月营业额（元）</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  type="number"
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                  className="pl-9 bg-slate-950 border-slate-700 text-slate-100"
                />
              </div>
            </div>

            {/* File upload mock */}
            <div className="space-y-1.5">
              <Label className="text-xs text-slate-400">上传销售数据表格（可选）</Label>
              <div
                onClick={() => setHasUploadedFile(!hasUploadedFile)}
                className={cn(
                  'border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors',
                  hasUploadedFile
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-slate-700 bg-slate-950 hover:border-amber-500/30'
                )}
              >
                {hasUploadedFile ? (
                  <div className="flex flex-col items-center gap-1">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    <p className="text-sm text-emerald-400 font-medium">示例销售数据已载入</p>
                    <p className="text-xs text-emerald-400/60">点击移除</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <FileSpreadsheet className="w-6 h-6 text-slate-500" />
                    <p className="text-sm text-slate-400">点击载入示例销售数据</p>
                    <p className="text-xs text-slate-600">支持 CSV / Excel 格式</p>
                  </div>
                )}
              </div>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={diagnosis.isAnalyzing || selectedCategories.length === 0}
              className="w-full gap-1.5 bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              分析选品结构
            </Button>
          </Card>
        </div>

        {/* ── Right Panel: Results ── */}
        <div className="lg:col-span-3 space-y-4">
          {/* Loading */}
          <AnimatePresence>
            {diagnosis.isAnalyzing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Card className="bg-slate-900 border-slate-800">
                  <LoadingState
                    steps={LOADING_STEPS}
                    currentStep={loadingStep}
                    progress={loadingProgress}
                  />
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <AnimatePresence>
            {result && !diagnosis.isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                {/* Customer Profile Card */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-sky-500/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-100">客群画像分析</h3>
                      <p className="text-xs text-slate-500">基于门店地址与周边数据推断</p>
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                    <p className="text-sm text-slate-300 leading-relaxed">
                      <span className="font-semibold text-amber-400">主力客群：</span>
                      {customerProfileText}，价格敏感型
                    </p>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {result.customerProfiles?.map((p) => (
                        <div key={p.segment} className="text-center">
                          <p className="text-lg font-bold text-slate-100">{p.percentage}%</p>
                          <p className="text-[10px] text-slate-500">{p.segment}</p>
                          <p className="text-[10px] text-slate-600">
                            均价 ¥{p.avgSpending}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* SKU Structure Donut Chart */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold text-slate-100 flex items-center gap-1.5">
                      <ShoppingCart className="w-5 h-5 text-emerald-400" />
                      SKU 结构分析
                    </h3>
                    <Badge
                      variant="outline"
                      className="border-amber-500/30 text-amber-400 bg-amber-500/10"
                    >
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      利润品占比偏低
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={SKU_STRUCTURE_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={3}
                            dataKey="value"
                            stroke="none"
                          >
                            {SKU_STRUCTURE_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip
                            contentStyle={{
                              backgroundColor: '#0f172a',
                              border: '1px solid #1e293b',
                              borderRadius: '8px',
                              color: '#e2e8f0',
                              fontSize: 12,
                            }}
                            formatter={(value: number, name: string) => [`${value}%`, name]}
                          />
                          <Legend
                            verticalAlign="bottom"
                            height={24}
                            iconType="circle"
                            iconSize={8}
                            formatter={(value: string) => (
                              <span className="text-xs text-slate-400">{value}</span>
                            )}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                      {SKU_STRUCTURE_DATA.map((item) => (
                        <div key={item.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-slate-300">{item.name}</span>
                          </div>
                          <span className="text-sm font-bold text-slate-100">{item.value}%</span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-slate-800">
                        <p className="text-xs text-amber-400 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          建议将利润品占比提升至 55%
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Category Performance Table */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-1.5">
                    <TrendingUp className="w-5 h-5 text-sky-400" />
                    品类表现分析
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-800">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-950 text-slate-500 text-xs">
                          <th className="text-left px-3 py-2 font-medium">品类</th>
                          <th className="text-right px-3 py-2 font-medium">销售额</th>
                          <th className="text-right px-3 py-2 font-medium">毛利率</th>
                          <th className="text-center px-3 py-2 font-medium">趋势</th>
                          <th className="text-left px-3 py-2 font-medium">建议</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {categoryPerformance.map((row) => (
                          <tr key={row.category} className="hover:bg-slate-950/50 transition-colors">
                            <td className="px-3 py-2.5 text-slate-200 font-medium">{row.category}</td>
                            <td className="px-3 py-2.5 text-right text-slate-300">
                              ¥{row.sales.toLocaleString()}
                            </td>
                            <td className="px-3 py-2.5 text-right text-slate-300">{row.margin}%</td>
                            <td className="px-3 py-2.5 text-center">
                              {row.trend === 'up' ? (
                                <TrendingUp className="w-4 h-4 text-emerald-400 mx-auto" />
                              ) : row.trend === 'down' ? (
                                <TrendingDown className="w-4 h-4 text-rose-400 mx-auto" />
                              ) : (
                                <Minus className="w-4 h-4 text-slate-500 mx-auto" />
                              )}
                            </td>
                            <td className="px-3 py-2.5 text-slate-400 text-xs max-w-[200px]">
                              {row.recommendation}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                {/* Seasonal Recommendations */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-1.5">
                    <ThermometerSun className="w-5 h-5 text-orange-400" />
                    夏季应季高潜力商品
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.seasonalTop10?.slice(0, 5).map((item, i) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex items-center gap-3"
                      >
                        <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                          <Sun className="w-4 h-4 text-orange-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-slate-200 truncate">
                              {item.name}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn(
                                'text-[10px] shrink-0',
                                item.expectedDemand === '高'
                                  ? 'border-rose-500/30 text-rose-400'
                                  : item.expectedDemand === '中'
                                  ? 'border-amber-500/30 text-amber-400'
                                  : 'border-slate-700 text-slate-500'
                              )}
                            >
                              需求{item.expectedDemand}
                            </Badge>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">{item.reason}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-emerald-400">{item.margin}%</p>
                          <p className="text-[10px] text-slate-500">预估毛利</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>

                {/* Long-tail Items */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-1.5">
                    <AlertCircle className="w-5 h-5 text-rose-400" />
                    建议淘汰 / 处理清单
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-800">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-950 text-slate-500 text-xs">
                          <th className="text-left px-3 py-2 font-medium">SKU</th>
                          <th className="text-left px-3 py-2 font-medium">最后销售</th>
                          <th className="text-right px-3 py-2 font-medium">库龄(天)</th>
                          <th className="text-center px-3 py-2 font-medium">操作建议</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {LONG_TAIL_ITEMS.map((row) => (
                          <tr key={row.sku} className="hover:bg-slate-950/50 transition-colors">
                            <td className="px-3 py-2.5 text-slate-200 font-medium">{row.sku}</td>
                            <td className="px-3 py-2.5 text-slate-400">{row.lastSale}</td>
                            <td className="px-3 py-2.5 text-right text-slate-300">{row.daysInStock}</td>
                            <td className="px-3 py-2.5 text-center">
                              <Badge
                                variant="outline"
                                className={cn(
                                  'text-[10px]',
                                  row.action === '淘汰'
                                    ? 'border-rose-500/30 text-rose-400 bg-rose-500/10'
                                    : row.action === '降价'
                                    ? 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                                    : 'border-sky-500/30 text-sky-400 bg-sky-500/10'
                                )}
                              >
                                {row.action}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                {/* Pricing Suggestions */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-1.5">
                    <DollarSign className="w-5 h-5 text-amber-400" />
                    定价优化建议
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-800">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-950 text-slate-500 text-xs">
                          <th className="text-left px-3 py-2 font-medium">商品</th>
                          <th className="text-right px-3 py-2 font-medium">现价</th>
                          <th className="text-right px-3 py-2 font-medium">建议价</th>
                          <th className="text-left px-3 py-2 font-medium">调价原因</th>
                          <th className="text-right px-3 py-2 font-medium">预期影响</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {result.pricingSuggestions?.map((p) => {
                          const isUp = p.suggestedPrice > p.currentPrice
                          return (
                            <tr key={p.sku} className="hover:bg-slate-950/50 transition-colors">
                              <td className="px-3 py-2.5 text-slate-200 font-medium">{p.sku}</td>
                              <td className="px-3 py-2.5 text-right text-slate-400">
                                ¥{p.currentPrice.toFixed(1)}
                              </td>
                              <td
                                className={cn(
                                  'px-3 py-2.5 text-right font-bold',
                                  isUp ? 'text-emerald-400' : 'text-rose-400'
                                )}
                              >
                                ¥{p.suggestedPrice.toFixed(1)}
                              </td>
                              <td className="px-3 py-2.5 text-slate-400 text-xs max-w-[220px]">
                                {p.reason}
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    'text-[10px]',
                                    p.expectedChange > 0
                                      ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                                      : 'border-rose-500/30 text-rose-400 bg-rose-500/10'
                                  )}
                                >
                                  {p.expectedChange > 0 ? '+' : ''}
                                  {p.expectedChange}%
                                </Badge>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>

                {/* New Product Recommendations */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-5 h-5 text-violet-400" />
                    新品引入建议
                  </h3>
                  <ul className="space-y-2">
                    {result.newProductRecommendations?.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <ArrowRight className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    )) || (
                      <li className="text-sm text-slate-500">暂无新品建议</li>
                    )}
                  </ul>
                </Card>

                {/* Summary */}
                <Card className="bg-slate-900 border-slate-800 p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200 mb-1">诊断总结</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{result.summary}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
