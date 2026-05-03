import { motion } from 'framer-motion'
import {
  Store,
  Sparkles,
  TrendingUp,
  Shield,
  Zap,
  Users,
  LayoutDashboard,
  Gift,
  CheckCircle2,
} from 'lucide-react'

interface BrandPanelProps {
  mode: 'login' | 'register'
}

export default function BrandPanel({ mode }: BrandPanelProps) {
  const isRegister = mode === 'register'

  const stats = [
    { icon: Users, value: '10,000+', label: '服务店主', color: 'text-amber-400' },
    { icon: LayoutDashboard, value: '8大模块', label: '全面诊断', color: 'text-sky-400' },
    { icon: TrendingUp, value: '23%', label: '平均提升', color: 'text-emerald-400' },
  ]

  const features = [
    'AI选址评估',
    '经营健康诊断',
    '货架陈列优化',
    '选品策略分析',
  ]

  return (
    <div className="w-full md:w-[45%] relative flex flex-col justify-between p-8 md:p-10 overflow-hidden bg-gradient-to-br from-[#1a1a24] via-[#0f0f16] to-[#0a0a0f]">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/[0.03] via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-amber-500/[0.04] blur-[80px]" aria-hidden="true" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-amber-600/[0.03] blur-[100px]" aria-hidden="true" />

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo */}
        <motion.div
          className="mb-8"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
            <div className="relative flex items-center justify-center">
              <Store className="w-9 h-9 text-slate-950" />
              <Sparkles className="w-4 h-4 text-slate-950 absolute -top-1 -right-1" />
            </div>
          </div>
        </motion.div>

        {/* Brand Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
          店智 AI
        </h1>
        <p className="text-base md:text-lg text-amber-400 font-medium mb-6">
          智能门店诊断专家
        </p>

        {/* Description */}
        <p className="text-sm text-[#8B8D9E] max-w-[280px] leading-relaxed mb-8">
          融合 AI 大模型与行业大数据，为零售店主提供选址、经营诊断、货架优化等一站式智能分析服务。
        </p>

        {/* Register bonus banner */}
        {isRegister && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-8 rounded-xl bg-gradient-to-r from-amber-500/15 to-amber-600/10 border border-amber-500/20 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-300">注册即送 100 积分</p>
                <p className="text-xs text-amber-200/70">可免费体验 10 次 AI 诊断</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 mb-8">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <Icon className={`w-4 h-4 ${s.color} mx-auto mb-1`} />
                <div className={`text-sm font-bold ${s.color}`}>{s.value}</div>
                <div className="text-[10px] text-[#6B6E7E] mt-0.5">{s.label}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Features panel */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm p-4"
        >
          <p className="text-xs text-[#6B6E7E] mb-3 uppercase tracking-wider">核心能力</p>
          <div className="grid grid-cols-2 gap-2">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-[#9B9DAD]">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
                <span className="text-xs">{f}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <div className="relative z-10 mt-8">
        <p className="text-[10px] text-[#4A4B55]">
          &copy; {new Date().getFullYear()} 店智 AI. All rights reserved.
        </p>
      </div>
    </div>
  )
}
