import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Sparkles,
  Building2,
  Navigation,
  Store,
  Landmark,
  Home,
  DollarSign,
  Clock,
  Lightbulb,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'
import ScoreRing from '@/components/ScoreRing'
import ScoreRadar from '@/components/ScoreRadar'
import LoadingState from '@/components/LoadingState'
import PhotoUploader from '@/components/PhotoUploader'
import VoiceInput from '@/components/VoiceInput'
import { useLocationStore } from '@/stores/useLocationStore'
import { aiService } from '@/services/aiService'
import { cn } from '@/lib/utils'

const LOCATION_STEPS = [
  '抓取周边POI...',
  '分析竞品密度...',
  '计算租金合理性...',
  '生成选址建议...',
]

const poiIconMap: Record<string, React.ReactNode> = {
  school: <Landmark className="w-4 h-4 text-amber-400" />,
  hospital: <Building2 className="w-4 h-4 text-rose-400" />,
  residential: <Home className="w-4 h-4 text-emerald-400" />,
  office: <Store className="w-4 h-4 text-sky-400" />,
}

export default function LocationPage() {
  const store = useLocationStore()
  const { input, result, isAnalyzing, setInput, setResult, setIsAnalyzing } = store

  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [quickText, setQuickText] = useState('')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startAnalysis = useCallback(async () => {
    setIsAnalyzing(true)
    setResult(null)
    setCurrentStep(0)
    setProgress(0)

    const stepDuration = 1500 / LOCATION_STEPS.length

    intervalRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1
        if (next >= LOCATION_STEPS.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          return prev
        }
        setProgress(Math.round((next / LOCATION_STEPS.length) * 100))
        return next
      })
    }, stepDuration)

    try {
      const data = await aiService.analyzeLocation({
        ...input,
        quickText: quickText || undefined,
      } as any)
      if (intervalRef.current) clearInterval(intervalRef.current)
      setProgress(100)
      setCurrentStep(LOCATION_STEPS.length - 1)
      setResult(data)
    } catch (err) {
      if (intervalRef.current) clearInterval(intervalRef.current)
    } finally {
      setIsAnalyzing(false)
    }
  }, [input, quickText, setIsAnalyzing, setResult])

  const handleVoice = (text: string) => {
    setQuickText(text)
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
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-amber-400" />
            </div>
            <h2 className="text-lg font-semibold text-slate-100">AI智能选址评估</h2>
          </div>

          {/* Address input */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">店铺地址</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="输入店铺地址，如：深圳市南山区科技园路1号"
                value={input.address}
                onChange={(e) => setInput({ address: e.target.value })}
                className="pl-9 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Photo uploader */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">上传店面照片 / 街景</label>
            <PhotoUploader maxCount={3} />
          </div>

          {/* Voice input */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">语音描述位置</label>
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex flex-col items-center gap-3">
              <VoiceInput onTranscript={handleVoice} />
              {quickText && (
                <div className="w-full text-sm text-slate-300 bg-slate-900 rounded-md px-3 py-2 border border-slate-800">
                  {quickText}
                </div>
              )}
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">月租金 (¥)</label>
              <Input
                type="number"
                placeholder="8000"
                value={input.monthlyRent || ''}
                onChange={(e) => setInput({ monthlyRent: Number(e.target.value) })}
                className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">面积 (㎡)</label>
              <Input
                type="number"
                placeholder="30"
                value={input.area || ''}
                onChange={(e) => setInput({ area: Number(e.target.value) })}
                className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">预估月营业额 (¥)</label>
              <Input
                type="number"
                placeholder="60000"
                className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">计划投资额 (¥)</label>
              <Input
                type="number"
                placeholder="150000"
                className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
              />
            </div>
          </div>

          <Button
            onClick={startAnalysis}
            disabled={isAnalyzing}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold h-10"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                评估中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                开始选址评估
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
                    <Navigation className="w-6 h-6 text-slate-500" />
                  </EmptyMedia>
                  <EmptyTitle className="text-slate-300">等待选址评估</EmptyTitle>
                  <EmptyDescription>
                    在左侧面板输入地址、租金和面积等信息，AI将自动分析周边客流、竞争密度、租金合理性并生成选址建议。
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
                steps={LOCATION_STEPS}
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
              {/* Overall Score + Radar */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <ScoreRing score={result.overallScore} size={140} strokeWidth={12} />
                    <span className="text-xs text-slate-500">综合选址评分</span>
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="text-lg font-semibold text-slate-100 mb-1">
                      综合评分 <span className={cn(
                        result.overallScore >= 80 ? 'text-emerald-400' :
                        result.overallScore >= 60 ? 'text-amber-400' : 'text-rose-400'
                      )}>{result.overallScore}</span> 分
                    </h3>
                    <p className="text-sm text-slate-500 mb-3">
                      {result.overallScore >= 80
                        ? '选址条件优秀，建议尽快签约'
                        : result.overallScore >= 60
                        ? '整体良好，部分维度可优化'
                        : '选址存在明显短板，需谨慎评估'}
                    </p>
                    <ScoreRadar
                      data={result.dimensions.map((d) => ({ name: d.name, score: d.score }))}
                    />
                  </div>
                </div>
              </div>

              {/* District Profile + POI */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-slate-100">商圈画像</h3>
                  <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/20 ml-2">
                    {result.districtType}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.pois.map((poi, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 bg-slate-950 rounded-lg px-3 py-2.5 border border-slate-800"
                    >
                      <div className="w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center shrink-0">
                        {poiIconMap[poi.type] || <MapPin className="w-4 h-4 text-slate-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-200 truncate">{poi.name}</p>
                        <p className="text-xs text-slate-500">
                          {poi.type === 'residential' ? `${poi.count}个小区` : `${poi.distance}m`}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Competitor Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Store className="w-4 h-4 text-rose-400" />
                  <h3 className="text-sm font-semibold text-slate-100">周边竞品</h3>
                </div>
                <div className="rounded-lg border border-slate-800 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-800 hover:bg-transparent">
                        <TableHead className="text-slate-400">名称</TableHead>
                        <TableHead className="text-slate-400">品牌</TableHead>
                        <TableHead className="text-slate-400">距离</TableHead>
                        <TableHead className="text-slate-400">类型</TableHead>
                        <TableHead className="text-slate-400">状态</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {result.competitors.map((c, i) => (
                        <TableRow key={i} className="border-slate-800">
                          <TableCell className="text-slate-200 font-medium">{c.name}</TableCell>
                          <TableCell className="text-slate-400">{c.brand}</TableCell>
                          <TableCell className="text-slate-400">{c.distance}m</TableCell>
                          <TableCell className="text-slate-400">{c.type}</TableCell>
                          <TableCell>
                            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]">
                              {c.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Rent Analysis + Payback */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="w-4 h-4 text-amber-400" />
                    <h3 className="text-sm font-semibold text-slate-100">租金分析</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">月租金</span>
                      <span className="text-sm text-slate-200 font-medium">
                        ¥{result.rentAnalysis.monthlyRent.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">面积</span>
                      <span className="text-sm text-slate-200 font-medium">
                        {result.rentAnalysis.area}㎡
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">租金占比</span>
                      <span className="text-sm text-slate-200 font-medium">
                        {result.rentAnalysis.rentRatio}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                      <span className="text-xs text-slate-500"> verdict</span>
                      <Badge
                        className={cn(
                          result.rentAnalysis.verdict === '合理'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        )}
                      >
                        {result.rentAnalysis.verdict}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-4 h-4 text-sky-400" />
                    <h3 className="text-sm font-semibold text-slate-100">回本周期预测</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">预计回本</span>
                      <span className="text-sm text-slate-200 font-medium">
                        {result.paybackPeriod.months}个月
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">计划投资</span>
                      <span className="text-sm text-slate-200 font-medium">
                        ¥{(result.paybackPeriod.investment / 10000).toFixed(0)}万
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">预估月利润</span>
                      <span className="text-sm text-emerald-400 font-medium">
                        ¥{result.paybackPeriod.monthlyProfit.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                      <span className="text-xs text-slate-500">置信度</span>
                      <span className="text-sm text-amber-400 font-medium">
                        {result.paybackPeriod.confidence}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-slate-100">选址建议</h3>
                </div>
                <div className="space-y-2">
                  {result.suggestions.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 bg-slate-950 rounded-lg px-3 py-2.5 border border-slate-800"
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-[10px] text-amber-400 font-bold">{i + 1}</span>
                      </span>
                      <span className="text-sm text-slate-300 leading-relaxed">{s}</span>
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
