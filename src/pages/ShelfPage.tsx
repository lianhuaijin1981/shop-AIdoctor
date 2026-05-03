import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  ImagePlus,
  AlertTriangle,
  AlertCircle,
  Info,
  ChevronDown,
  ChevronUp,
  Sparkles,
  RefreshCw,
  Eye,
  Package,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Upload,
} from 'lucide-react'
import { cn } from '../lib/utils'
import { useShelfStore } from '../stores/useShelfStore'
import { aiService } from '../services/aiService'
import { useImageUpload } from '../hooks/useImageUpload'
import LoadingState from '../components/LoadingState'
import ScoreRing from '../components/ScoreRing'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Card } from '../components/ui/card'
import { Switch } from '../components/ui/switch'

/* ─────────────────────────── sample data ─────────────────────────── */

const SAMPLE_SHELVES = [
  { id: 'drink', name: '饮料货架示例', color: 'from-sky-500/20 to-sky-900/20', icon: '💧' },
  { id: 'snack', name: '零食货架示例', color: 'from-amber-500/20 to-amber-900/20', icon: '🍿' },
  { id: 'mixed', name: '综合货架示例', color: 'from-emerald-500/20 to-emerald-900/20', icon: '🛒' },
]

const LOADING_STEPS = ['识别商品SKU...', '分析陈列位置...', '检测价签...', '生成优化建议...']

// Mock bounding boxes relative to a 100% shelf image (x%, y%, w%, h%)
const MOCK_BBOXES = [
  { id: '1', name: '可口可乐', x: 5, y: 12, w: 12, h: 20, status: 'ok', category: '饮料' },
  { id: '2', name: '农夫山泉', x: 18, y: 12, w: 10, h: 20, status: 'ok', category: '饮料' },
  { id: '3', name: '红牛', x: 30, y: 12, w: 8, h: 20, status: 'ok', category: '功能饮料' },
  { id: '4', name: '乐事薯片', x: 40, y: 12, w: 10, h: 20, status: 'ok', category: '零食' },
  { id: '5', name: '奥利奥', x: 52, y: 12, w: 10, h: 20, status: 'ok', category: '零食' },
  { id: '6', name: '百岁山', x: 64, y: 12, w: 10, h: 20, status: 'ok', category: '饮料' },
  { id: '7', name: '恰恰每日坚果', x: 76, y: 12, w: 10, h: 20, status: 'danger', category: '零食' },
  { id: '8', name: '和其正凉茶', x: 88, y: 12, w: 8, h: 20, status: 'warning', category: '饮料' },
  { id: '9', name: '康师傅红烧牛肉面', x: 5, y: 38, w: 12, h: 20, status: 'ok', category: '方便面' },
  { id: '10', name: '统一老坛酸菜面', x: 18, y: 38, w: 12, h: 20, status: 'ok', category: '方便面' },
  { id: '11', name: '卫龙大面筋', x: 32, y: 38, w: 10, h: 20, status: 'ok', category: '零食' },
  { id: '12', name: '旺旺仙贝', x: 44, y: 38, w: 10, h: 20, status: 'ok', category: '零食' },
  { id: '13', name: '双汇火腿肠', x: 56, y: 38, w: 12, h: 20, status: 'ok', category: '速食' },
  { id: '14', name: '美好时光海苔', x: 70, y: 38, w: 10, h: 20, status: 'warning', category: '零食' },
  { id: '15', name: '统一冰红茶', x: 82, y: 38, w: 10, h: 20, status: 'ok', category: '饮料' },
  { id: '16', name: '德芙巧克力', x: 5, y: 64, w: 10, h: 20, status: 'warning', category: '糖果' },
  { id: '17', name: '云南白药牙膏', x: 18, y: 64, w: 10, h: 20, status: 'danger', category: '日用品' },
  { id: '18', name: '清风抽纸', x: 30, y: 64, w: 10, h: 20, status: 'ok', category: '日用品' },
  { id: '19', name: '洽洽香瓜子', x: 42, y: 64, w: 10, h: 20, status: 'warning', category: '零食' },
  { id: '20', name: '费列罗巧克力', x: 54, y: 64, w: 10, h: 20, status: 'danger', category: '糖果' },
]

// “调整后” corrected positions
const CORRECTED_BBOXES = MOCK_BBOXES.map((b) => {
  if (b.name === '和其正凉茶') return { ...b, x: 40, y: 38, status: 'ok' as const }
  if (b.name === '恰恰每日坚果') return { ...b, status: 'ok' as const }
  if (b.name === '云南白药牙膏') return { ...b, y: 38, status: 'ok' as const }
  if (b.name === '费列罗巧克力') return { ...b, y: 38, status: 'ok' as const }
  return b
})

const MOCK_ISSUES = [
  {
    id: '1',
    level: 'danger' as const,
    icon: AlertTriangle,
    title: '可乐放在底层（错误），应上移至1.2-1.6米黄金区',
    detail: '高销量商品放置在低位C区，消费者视线难以触及，导致销量损失约15%',
  },
  {
    id: '2',
    level: 'warning' as const,
    icon: AlertCircle,
    title: '泡面排面仅3个但销量TOP1，建议增加至5个',
    detail: '康师傅红烧牛肉面为门店销量冠军，当前排面数3个低于推荐值5个',
  },
  {
    id: '3',
    level: 'warning' as const,
    icon: AlertCircle,
    title: '价签缺失3处',
    detail: '费列罗巧克力、洽洽香瓜子、和其正凉茶无价格标签，影响购买决策',
  },
  {
    id: '4',
    level: 'warning' as const,
    icon: AlertCircle,
    title: '啤酒与花生未关联陈列',
    detail: '高关联度商品分散陈列，错失连带销售机会，建议相邻摆放',
  },
]

const MOCK_SUGGESTIONS = [
  '将可口可乐、红牛等高销量饮料从底层移至黄金陈列区（1.2-1.6m）',
  '泡面排面从3个扩展至5个，并关联陈列火腿肠与卤蛋',
  '立即补全费列罗、洽洽瓜子、和其正凉茶的价签',
  '收银台增设绿箭薄荷糖、阿尔卑斯棒棒糖等高毛利冲动消费品',
  '饮料区与零食区相邻调整，提升连带率约15%',
]

/* ───────────────────────── helpers ───────────────────────── */

function generateShelfPlaceholder(name: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 800
  const ctx = canvas.getContext('2d')!
  // background
  ctx.fillStyle = '#1e293b'
  ctx.fillRect(0, 0, 600, 800)
  // shelf lines
  ctx.strokeStyle = '#334155'
  ctx.lineWidth = 2
  for (let i = 0; i < 5; i++) {
    const y = i * 160
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(600, y)
    ctx.stroke()
  }
  // product blocks
  const colors = ['#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444', '#ec4899']
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      const x = col * 72 + 8
      const y = row * 160 + 12
      const w = 60
      const h = 136
      ctx.fillStyle = colors[(row + col) % colors.length] + '40'
      ctx.fillRect(x, y, w, h)
      ctx.strokeStyle = colors[(row + col) % colors.length] + '80'
      ctx.strokeRect(x, y, w, h)
    }
  }
  // text
  ctx.fillStyle = '#94a3b8'
  ctx.font = '14px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(name, 300, 40)
  return canvas.toDataURL('image/png')
}

/* ───────────────────────── component ───────────────────────── */

export default function ShelfPage() {
  const store = useShelfStore()
  const { images, addImages, clearImages, uploading } = useImageUpload(3)
  const [loadingStep, setLoadingStep] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [showAfter, setShowAfter] = useState(false)
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null)
  const [shelfImage, setShelfImage] = useState<string | null>(null)
  const [showAnnotations, setShowAnnotations] = useState(true)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => cleanup, [cleanup])

  const startAnalysis = useCallback(
    async (imageSrc: string) => {
      setShelfImage(imageSrc)
      store.setIsAnalyzing(true)
      store.setResult(null)
      setLoadingStep(0)
      setLoadingProgress(0)
      setShowAfter(false)
      setExpandedIssue(null)

      let step = 0
      timerRef.current = setInterval(() => {
        step++
        setLoadingStep(step)
        setLoadingProgress(Math.min((step / LOADING_STEPS.length) * 100, 95))
        if (step >= LOADING_STEPS.length) {
          cleanup()
        }
      }, 600)

      try {
        const result = await aiService.analyzeShelf({
          storeId: store.input.storeId,
          shelfPhotos: [imageSrc],
          shelfCount: store.input.shelfCount,
          totalSKUs: store.input.totalSKUs,
          categoryMix: store.input.categoryMix,
        })
        store.setResult(result)
      } catch (e) {
        console.error(e)
      } finally {
        cleanup()
        setLoadingProgress(100)
        store.setIsAnalyzing(false)
      }
    },
    [store, cleanup]
  )

  const handleSampleClick = useCallback(
    (sample: (typeof SAMPLE_SHELVES)[number]) => {
      const img = generateShelfPlaceholder(sample.name)
      startAnalysis(img)
    },
    [startAnalysis]
  )

  const handleUploadChange = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return
      addImages(files)
    },
    [addImages]
  )

  // When images are added via PhotoUploader hook, auto-start analysis
  useEffect(() => {
    if (images.length > 0 && !store.isAnalyzing && !store.result) {
      startAnalysis(images[images.length - 1])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      handleUploadChange(e.dataTransfer.files)
    },
    [handleUploadChange]
  )

  const handleReset = () => {
    clearImages()
    store.reset()
    setShelfImage(null)
    setShowAfter(false)
    setExpandedIssue(null)
    setLoadingStep(0)
    setLoadingProgress(0)
  }

  const result = store.result
  const score = result?.overallScore ?? 82
  const skuList = result?.skuList ?? []
  const skuCount = skuList.length || 35

  // category breakdown
  const categoryBreakdown = skuList.reduce(
    (acc, sku) => {
      acc[sku.category] = (acc[sku.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  const activeBboxes = showAfter ? CORRECTED_BBOXES : MOCK_BBOXES

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">AI 货架陈列诊断</h1>
          <p className="text-sm text-slate-500 mt-1">
            上传货架正面照片，AI 自动识别 SKU、检测陈列问题、生成优化方案
          </p>
        </div>
        {(store.result || store.isAnalyzing || shelfImage) && (
          <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5 border-slate-700 text-slate-300 hover:bg-slate-800">
            <RefreshCw className="w-3.5 h-3.5" />
            重新分析
          </Button>
        )}
      </div>

      {/* ── Upload Section (when no analysis running / no result) ── */}
      <AnimatePresence>
        {!store.isAnalyzing && !result && !shelfImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Main upload area */}
            <Card className="bg-slate-900 border-slate-800 p-6">
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed border-slate-700 rounded-xl p-10 text-center hover:border-amber-500/50 transition-colors bg-slate-950/50"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center">
                    <Upload className="w-7 h-7 text-slate-400" />
                  </div>
                  <p className="text-base text-slate-300 font-medium">
                    拍摄货架正面照片，建议光线充足、正面平视
                  </p>
                  <p className="text-sm text-slate-500">
                    拖拽图片到此处，或
                    <label className="text-amber-400 cursor-pointer hover:underline mx-1">
                      点击上传
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleUploadChange(e.target.files)}
                      />
                    </label>
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const input = document.createElement('input')
                        input.type = 'file'
                        input.accept = 'image/*'
                        input.capture = 'environment'
                        input.onchange = (e) =>
                          handleUploadChange((e.target as HTMLInputElement).files)
                        input.click()
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-slate-800 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                      拍照上传
                    </button>
                  </div>
                  {uploading && <p className="text-xs text-amber-400 mt-2">上传中...</p>}
                </div>
              </div>
            </Card>

            {/* Sample photos */}
            <div>
              <p className="text-sm text-slate-500 mb-3 flex items-center gap-1.5">
                <ImagePlus className="w-3.5 h-3.5" />
                或点击示例照片快速体验
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SAMPLE_SHELVES.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleSampleClick(sample)}
                    className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 hover:border-amber-500/40 transition-all text-left"
                  >
                    <div
                      className={cn(
                        'h-40 bg-gradient-to-br flex items-center justify-center text-5xl',
                        sample.color
                      )}
                    >
                      {sample.icon}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium text-slate-200 group-hover:text-amber-400 transition-colors">
                        {sample.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">点击开始 AI 分析</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Loading State ── */}
      <AnimatePresence>
        {store.isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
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

      {/* ── Analysis Results ── */}
      <AnimatePresence>
        {result && shelfImage && !store.isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* ── Left: Shelf Image with Overlays ── */}
            <div className="space-y-4">
              <Card className="bg-slate-900 border-slate-800 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-amber-400" />
                    货架识别视图
                  </h3>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer">
                      <Switch
                        checked={showAnnotations}
                        onCheckedChange={setShowAnnotations}
                        className="scale-75"
                      />
                      标注
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer">
                      <Switch
                        checked={showAfter}
                        onCheckedChange={setShowAfter}
                        className="scale-75"
                      />
                      {showAfter ? '调整后' : '调整前'}
                    </label>
                  </div>
                </div>

                {/* Image container with overlays */}
                <div className="relative rounded-lg overflow-hidden bg-slate-950 aspect-[3/4]">
                  <img
                    src={shelfImage}
                    alt="货架照片"
                    className="w-full h-full object-cover opacity-80"
                  />

                  {/* Golden zone highlight band (1.2-1.6m ≈ 25%-55% height visually) */}
                  <div
                    className="absolute left-0 right-0 bg-amber-500/10 border-y border-amber-500/30"
                    style={{ top: '25%', height: '30%' }}
                  >
                    <span className="absolute top-1 left-2 text-[10px] text-amber-400 font-medium bg-amber-500/20 px-1.5 py-0.5 rounded">
                      黄金陈列区 1.2-1.6m
                    </span>
                  </div>

                  {/* Bounding boxes */}
                  {showAnnotations &&
                    activeBboxes.map((box) => (
                      <div
                        key={box.id}
                        className={cn(
                          'absolute border-2 rounded-sm transition-all duration-500',
                          box.status === 'danger'
                            ? 'border-rose-500 bg-rose-500/10'
                            : box.status === 'warning'
                            ? 'border-amber-500 bg-amber-500/10'
                            : 'border-emerald-500/40 bg-emerald-500/5'
                        )}
                        style={{
                          left: `${box.x}%`,
                          top: `${box.y}%`,
                          width: `${box.w}%`,
                          height: `${box.h}%`,
                        }}
                      >
                        {/* Label */}
                        <span
                          className={cn(
                            'absolute -top-5 left-0 text-[9px] whitespace-nowrap px-1 py-0.5 rounded font-medium',
                            box.status === 'danger'
                              ? 'bg-rose-500 text-white'
                              : box.status === 'warning'
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-emerald-500/80 text-white'
                          )}
                        >
                          {box.name}
                        </span>
                        {/* Status marker */}
                        {box.status === 'danger' && (
                          <AlertTriangle className="absolute -right-2 -top-2 w-4 h-4 text-rose-500 bg-slate-950 rounded-full" />
                        )}
                        {box.status === 'warning' && (
                          <AlertCircle className="absolute -right-2 -top-2 w-4 h-4 text-amber-500 bg-slate-950 rounded-full" />
                        )}
                      </div>
                    ))}

                  {/* After view label */}
                  {showAfter && (
                    <div className="absolute top-3 right-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs px-2 py-1 rounded font-medium">
                      <CheckCircle2 className="w-3 h-3 inline mr-1" />
                      调整后预览
                    </div>
                  )}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mt-3 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-sm border border-emerald-500/40 bg-emerald-500/10" />
                    <span className="text-slate-500">正常</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-sm border border-amber-500 bg-amber-500/10" />
                    <span className="text-slate-500">警告</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-sm border border-rose-500 bg-rose-500/10" />
                    <span className="text-slate-500">危险</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-amber-500/20 border-y border-amber-500/30" />
                    <span className="text-slate-500">黄金区</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* ── Right: Analysis Panel ── */}
            <div className="space-y-4">
              {/* Score Ring */}
              <Card className="bg-slate-900 border-slate-800 p-5">
                <div className="flex items-center gap-6">
                  <ScoreRing score={score} size={110} strokeWidth={9} />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-100">陈列健康度</h3>
                    <p className="text-sm text-slate-500 mt-1">{score >= 80 ? '优秀' : score >= 60 ? '良好' : '需优化'}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        结构合理
                      </Badge>
                      {score < 80 && (
                        <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          有待提升
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              {/* SKU Summary */}
              <Card className="bg-slate-900 border-slate-800 p-4">
                <h4 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-sky-400" />
                  SKU 识别汇总
                </h4>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-2xl font-bold text-slate-100">{skuCount}</span>
                  <span className="text-xs text-slate-500">个 SKU 已识别</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(categoryBreakdown)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6)
                    .map(([cat, count]) => (
                      <Badge
                        key={cat}
                        variant="outline"
                        className="border-slate-700 text-slate-400 bg-slate-950"
                      >
                        {cat} {count}个
                      </Badge>
                    ))}
                </div>
              </Card>

              {/* Issues List */}
              <Card className="bg-slate-900 border-slate-800 p-4">
                <h4 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  问题清单
                  <Badge variant="outline" className="ml-auto border-rose-500/30 text-rose-400 bg-rose-500/10 text-xs">
                    {MOCK_ISSUES.length} 项
                  </Badge>
                </h4>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {MOCK_ISSUES.map((issue) => {
                    const Icon = issue.icon
                    const isOpen = expandedIssue === issue.id
                    return (
                      <div
                        key={issue.id}
                        className={cn(
                          'rounded-lg border transition-colors',
                          issue.level === 'danger'
                            ? 'border-rose-500/20 bg-rose-500/5'
                            : 'border-amber-500/20 bg-amber-500/5'
                        )}
                      >
                        <button
                          onClick={() => setExpandedIssue(isOpen ? null : issue.id)}
                          className="w-full flex items-start gap-2 p-3 text-left"
                        >
                          <Icon
                            className={cn(
                              'w-4 h-4 shrink-0 mt-0.5',
                              issue.level === 'danger' ? 'text-rose-400' : 'text-amber-400'
                            )}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <Badge
                                variant="outline"
                                className={cn(
                                  'text-[10px] px-1 py-0',
                                  issue.level === 'danger'
                                    ? 'border-rose-500/30 text-rose-400 bg-rose-500/10'
                                    : 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                                )}
                              >
                                {issue.level === 'danger' ? '危险' : '警告'}
                              </Badge>
                              <span className="text-sm text-slate-200">{issue.title}</span>
                            </div>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                          )}
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="px-3 pb-3 pt-0 flex items-start gap-2">
                                <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                                <p className="text-xs text-slate-400">{issue.detail}</p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </Card>

              {/* Suggestions */}
              <Card className="bg-slate-900 border-slate-800 p-4">
                <h4 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  优化建议
                </h4>
                <ol className="space-y-2">
                  {MOCK_SUGGESTIONS.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </Card>

              {/* Cross-sell suggestions from result */}
              {result?.crossSellSuggestions && result.crossSellSuggestions.length > 0 && (
                <Card className="bg-slate-900 border-slate-800 p-4">
                  <h4 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    关联陈列建议
                  </h4>
                  <div className="space-y-3">
                    {result.crossSellSuggestions.slice(0, 3).map((cs) => (
                      <div
                        key={cs.id}
                        className="rounded-lg border border-slate-800 bg-slate-950 p-3"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-slate-200">{cs.title}</span>
                          <Badge
                            variant="outline"
                            className={cn(
                              'text-[10px]',
                              cs.priority === 'high'
                                ? 'border-rose-500/30 text-rose-400'
                                : 'border-amber-500/30 text-amber-400'
                            )}
                          >
                            {cs.priority === 'high' ? '高优先级' : '中优先级'}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500">{cs.description}</p>
                        <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                          <ArrowRight className="w-3 h-3" />
                          {cs.expectedImpact}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
