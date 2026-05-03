import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MapPin, Activity, Camera, Layers, Users, FileText, ClipboardList, GraduationCap,
  PlayCircle, ArrowRight, Zap, Shield, CheckCircle2, Star,
} from 'lucide-react'
import { Link } from 'react-router'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

const ParticleField = lazy(() => import('@/components/landing/ParticleField'))

/* ------------------------------------------------------------------ */
/*  Reusable animation helpers                                         */
/* ------------------------------------------------------------------ */

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function StaggerContainer({ children, className = '', stagger = 0.1 }: { children: React.ReactNode; className?: string; stagger?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

/* ------------------------------------------------------------------ */
/*  Count-up animation hook                                            */
/* ------------------------------------------------------------------ */

function useCountUp(target: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const started = useRef(false)

  useEffect(() => {
    if (!isInView || (startOnView && started.current)) return
    started.current = true
    const startTime = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isInView, target, duration, startOnView])

  return { count, ref }
}

/* ------------------------------------------------------------------ */
/*  Section 1 — Hero (full viewport)                                   */
/* ------------------------------------------------------------------ */

function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const line1Words = ['AI', '懂你的店']
  const line2Words = ['让数据', '驱动', '经营决策']

  const stat1 = useCountUp(10000, 2000)
  const stat2 = useCountUp(98, 2000)
  const stat3 = useCountUp(23, 2000)

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#0D0D12]"
    >
      {/* Three.js particle field */}
      <Suspense
        fallback={
          <div className="absolute inset-0 bg-[#0D0D12]">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_#FFB800_0%,transparent_70%)]" />
          </div>
        }
      >
        <ParticleField />
      </Suspense>

      {/* Grid lines overlay */}
      <div className="absolute inset-0 grid-lines pointer-events-none z-[1]" />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none z-[2]" />

      {/* Mouse-following radial glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,184,0,0.08), transparent 60%)`,
        }}
      />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0D12] to-transparent z-[4]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(255,184,0,0.4)] bg-[rgba(255,184,0,0.1)] text-amber-accent text-caption font-body">
            <Zap className="w-3 h-3" />
            AI 驱动的门店智能诊断专家
          </span>
        </motion.div>

        {/* Headline - word-by-word kinetic reveal */}
        <h1 className="font-display text-display-xl text-bone mb-6 leading-tight">
          <span className="block overflow-hidden">
            {line1Words.map((word, i) => (
              <motion.span
                key={`l1-${i}`}
                className="inline-block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'inline-block', marginRight: '0.2em' }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden">
            {line2Words.map((word, i) => (
              <motion.span
                key={`l2-${i}`}
                className={`inline-block ${word === '经营决策' ? 'text-amber-accent' : ''}`}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.6 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'inline-block', marginRight: '0.2em' }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          className="text-body-lg text-fog max-w-[640px] mx-auto mb-10 font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          选址评估 · 经营诊断 · 货架优化 · 智能选品 · 客群分析 · 合同审核 — 不懂数据的店主，也能获得专业级运营指导
        </motion.p>

        {/* CTA Group */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Link to="/register" className="btn-primary py-3.5 px-9 text-title-md">
            <Zap className="w-5 h-5" />
            免费体验诊断
          </Link>
          <button
            className="btn-ghost py-3.5 px-9 text-title-md"
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <PlayCircle className="w-5 h-5" />
            观看产品演示
          </button>
        </motion.div>

        {/* Trust Bar */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="text-center" ref={stat1.ref}>
            <div className="text-data-md text-amber-accent font-display">{stat1.count.toLocaleString()}+</div>
            <div className="text-body-sm text-fog mt-1">门店已诊断</div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-white/[0.08]" />
          <div className="text-center" ref={stat2.ref}>
            <div className="text-data-md text-amber-accent font-display">{stat2.count}%</div>
            <div className="text-body-sm text-fog mt-1">诊断准确率</div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-white/[0.08]" />
          <div className="text-center" ref={stat3.ref}>
            <div className="text-data-md text-amber-accent font-display">{stat3.count}%</div>
            <div className="text-body-sm text-fog mt-1">营业额平均提升</div>
          </div>
        </motion.div>
      </div>

      {/* Floating Dashboard Card */}
      <motion.div
        className="hidden lg:block absolute right-[8%] bottom-[15%] z-[5]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.6, ease: 'easeOut' }}
        style={{ perspective: '800px' }}
      >
        <motion.div
          className="glass-panel rounded-2xl p-5 w-[260px] amber-glow-border"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transform: 'rotateY(-12deg) rotateX(6deg)' }}
        >
          {/* Score ring */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90">
                <circle cx="28" cy="28" r="24" stroke="rgba(255,255,255,0.08)" strokeWidth="4" fill="none" />
                <circle cx="28" cy="28" r="24" stroke="#FFB800" strokeWidth="4" fill="none" strokeDasharray={`${(82 / 100) * 150.8} 150.8`} strokeLinecap="round" />
              </svg>
              <span className="absolute text-sm font-bold text-bone">82</span>
            </div>
            <div>
              <div className="text-xs text-fog">综合评分</div>
              <div className="text-sm font-medium text-bone">优秀</div>
            </div>
          </div>

          {/* Mini chart */}
          <div className="flex items-end gap-1 h-10 mb-4">
            {[40, 55, 45, 70, 60, 80, 75].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: i === 5 ? '#FFB800' : 'rgba(255,255,255,0.1)' }} />
            ))}
          </div>

          {/* Shelf thumbnail */}
          <div className="rounded-lg bg-white/[0.04] p-2 flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#2C2D36] flex items-center justify-center">
              <Camera className="w-3.5 h-3.5 text-fog" />
            </div>
            <div className="text-xs text-cloud">货架诊断完成</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 2 — Trust Strip (marquee)                                  */
/* ------------------------------------------------------------------ */

function TrustStrip() {
  const stores = [
    '便利店', '小超市', '餐饮店', '药店', '茶饮店', '文具店',
    '烟酒店', '生鲜店', '烘焙店', '快餐店',
  ]

  const doubled = [...stores, ...stores]

  return (
    <section className="relative py-10 bg-[#0D0D12] border-y border-white/[0.04] overflow-hidden">
      <div className="relative flex overflow-x-hidden group">
        <div className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {doubled.map((s, i) => (
            <span key={i} className="mx-8 text-lg font-medium text-[#3A3B47] hover:text-[#6B6E7E] transition-colors duration-300 cursor-default font-display">
              {s}
            </span>
          ))}
        </div>
        <div className="flex absolute top-0 animate-marquee2 whitespace-nowrap group-hover:[animation-play-state:paused]">
          {doubled.map((s, i) => (
            <span key={i} className="mx-8 text-lg font-medium text-[#3A3B47] hover:text-[#6B6E7E] transition-colors duration-300 cursor-default font-display">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 3 — 8 Core Modules (4×2 grid)                              */
/* ------------------------------------------------------------------ */

const modules = [
  {
    icon: MapPin,
    title: '智能选址评估',
    desc: '拍照+语音输入，AI生成商圈画像、选址评分、回本预测',
    badge: '10积分/次',
  },
  {
    icon: Activity,
    title: '经营健康诊断',
    desc: '数据问诊+异常归因，定位营业额下滑根因，生成30-60-90天方案',
    badge: '10积分/次',
  },
  {
    icon: Camera,
    title: '货架陈列诊断',
    desc: '拍照识别SKU、检测黄金陈列位、发现缺货/价签问题',
    badge: '10积分/次',
  },
  {
    icon: Layers,
    title: '智能选品优化',
    desc: '客群画像推断、SKU结构诊断、应季选品推荐、定价策略',
    badge: '10积分/次',
  },
  {
    icon: Users,
    title: '客群行为分析',
    desc: '客流时段分析、RFM分层、流失预警、口碑情感分析',
    badge: '10积分/次',
  },
  {
    icon: FileText,
    title: '合同/租约审核',
    desc: 'PDF上传、条款解析、风险识别、谈判话术生成',
    badge: '10积分/次',
  },
  {
    icon: ClipboardList,
    title: '诊断报告生成',
    desc: '一键汇总全模块分析，PDF导出，问题优先级排序',
    badge: '10积分/次',
  },
  {
    icon: GraduationCap,
    title: 'AI经营助手',
    desc: '知识库问答、成功案例学习、角色模拟训练',
    badge: '免费',
  },
]

function ModulesSection() {
  return (
    <section id="modules" className="relative py-24 bg-[#0D0D12] noise-overlay">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="text-caption text-amber-accent tracking-widest mb-4 block">AI 诊断全场景覆盖</span>
          <h2 className="font-display text-display-md text-bone mb-4">核心功能</h2>
          <p className="text-body-lg text-fog max-w-xl mx-auto">
            从选址到经营，从货架到选品，每个环节都有 AI 专业指导
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.1}>
          {modules.map((m, i) => {
            const Icon = m.icon
            return (
              <motion.div key={i} variants={staggerItem}>
                <div className="glass-card rounded-xl p-6 h-full flex flex-col group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(255,184,0,0.1)] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-6 h-6 text-amber-accent" />
                  </div>
                  <h3 className="text-title-md text-bone mb-2 group-hover:text-amber-accent transition-colors">
                    {m.title}
                  </h3>
                  <p className="text-body-sm text-fog leading-relaxed flex-1">{m.desc}</p>
                  <div className="mt-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-caption text-amber-accent bg-[rgba(255,184,0,0.1)] border border-[rgba(255,184,0,0.2)]">
                      {m.badge}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 4 — How It Works (3-step timeline)                         */
/* ------------------------------------------------------------------ */

const steps = [
  {
    num: 1,
    title: '上传/描述',
    desc: '拍照上传门店照片，或用语音描述经营问题',
    icon: <Camera className="w-6 h-6 text-amber-accent" />,
  },
  {
    num: 2,
    title: 'AI分析',
    desc: '大模型从10+维度智能评估，10秒生成诊断',
    icon: <Zap className="w-6 h-6 text-amber-accent" />,
  },
  {
    num: 3,
    title: '获取方案',
    desc: '专业级诊断报告，可执行、可追踪、可量化',
    icon: <ClipboardList className="w-6 h-6 text-amber-accent" />,
  },
]

function HowItWorksSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-display text-display-md text-bone mb-4">三步完成门店诊断</h2>
        </FadeIn>

        <div className="relative">
          {/* Connecting gradient line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-0.5">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-[#FFB800]/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <div className="relative flex flex-col items-center text-center">
                  {/* Number circle */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#FFB800] to-[#E5A600] flex items-center justify-center shadow-lg shadow-[#FFB800]/20 mb-6">
                    <span className="text-lg font-bold text-[#0D0D12] font-display">{step.num}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[rgba(255,184,0,0.1)] flex items-center justify-center mb-4">
                    {step.icon}
                  </div>

                  <h3 className="text-title-lg text-bone mb-3">{step.title}</h3>
                  <p className="text-body-sm text-fog leading-relaxed max-w-xs">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 5 — Live Demo Preview                                      */
/* ------------------------------------------------------------------ */

function DemoSection() {
  return (
    <section id="demo" className="relative py-24 bg-[#0D0D12] noise-overlay">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <FadeIn>
            <span className="text-caption text-amber-accent tracking-widest mb-4 block">实时体验</span>
            <h2 className="font-display text-display-md text-bone mb-4">
              3分钟，体验AI门店诊断
            </h2>
            <p className="text-body-lg text-fog mb-6 leading-relaxed">
              上传一张货架照片，AI 在数秒内完成 SKU 识别、陈列评分、黄金位置检测，
              并给出具体的优化建议。无需专业知识，即可获得专业级诊断。
            </p>
            <Link to="/app" className="btn-primary">
              立即体验完整功能
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>

          {/* Right glass demo card */}
          <FadeIn delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden glass-panel">
              {/* Shelf image with bounding boxes */}
              <div className="relative">
                <img
                  src="/hero-shelf.jpg"
                  alt="门店货架演示"
                  className="w-full h-auto object-cover opacity-90"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
                {/* Fallback background when image missing */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1A1B1F] to-[#2C2D36] -z-10" />

                {/* Floating bounding boxes */}
                <div className="absolute top-[15%] left-[10%] w-[25%] h-[18%] border-2 border-[#FFB800]/70 rounded-lg">
                  <span className="absolute -top-6 left-0 bg-[#FFB800] text-[#0D0D12] text-[10px] font-medium px-1.5 py-0.5 rounded">
                    可乐 6瓶装
                  </span>
                </div>
                <div className="absolute top-[40%] left-[35%] w-[20%] h-[15%] border-2 border-[#FFB800]/70 rounded-lg">
                  <span className="absolute -top-6 left-0 bg-[#FFB800] text-[#0D0D12] text-[10px] font-medium px-1.5 py-0.5 rounded">
                    薯片组合
                  </span>
                </div>
                <div className="absolute top-[60%] left-[60%] w-[18%] h-[12%] border-2 border-[#FFB800]/70 rounded-lg">
                  <span className="absolute -top-6 left-0 bg-[#FFB800] text-[#0D0D12] text-[10px] font-medium px-1.5 py-0.5 rounded">
                    饮料陈列
                  </span>
                </div>
              </div>

              {/* Info panel */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-[rgba(91,141,239,0.3)] text-[#5B8DEF] text-xs">
                      <Camera className="w-3 h-3" />
                      识别 35 个 SKU
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-fog">陈列评分</span>
                    <span className="text-xl font-bold text-amber-accent font-display">82/100</span>
                  </div>
                </div>

                <div className="rounded-lg bg-white/[0.04] border border-white/[0.06] p-3">
                  <div className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-amber-accent mt-0.5 shrink-0" />
                    <div className="text-sm text-cloud">
                      <span className="text-amber-accent font-medium">优化建议：</span>
                      可乐应上移至 1.2m 黄金区域，预计可提升 15% 销售额
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 6 — Pricing Teaser (积分制)                                */
/* ------------------------------------------------------------------ */

const pricingCards = [
  {
    title: '注册送100积分',
    desc: '新用户注册立即获得100积分，可免费体验10次AI诊断',
    accent: 'green',
    icon: <Star className="w-5 h-5" />,
  },
  {
    title: '¥100得120积分',
    desc: '充越多送越多，充值100元得120积分（含赠送20积分）',
    accent: 'amber',
    badge: '推荐',
    icon: <Zap className="w-5 h-5" />,
  },
  {
    title: '积分永久有效',
    desc: '积分不会过期，随时可用，无时间限制',
    accent: 'blue',
    icon: <Shield className="w-5 h-5" />,
  },
]

function PricingSection() {
  const accentMap: Record<string, { bg: string; text: string; border: string; cardBg: string }> = {
    green: {
      bg: 'bg-[rgba(76,175,124,0.15)]',
      text: 'text-[#4CAF7C]',
      border: 'border-[rgba(76,175,124,0.3)]',
      cardBg: 'from-[rgba(76,175,124,0.08)]',
    },
    amber: {
      bg: 'bg-[rgba(255,184,0,0.15)]',
      text: 'text-amber-accent',
      border: 'border-[rgba(255,184,0,0.3)]',
      cardBg: 'from-[rgba(255,184,0,0.08)]',
    },
    blue: {
      bg: 'bg-[rgba(91,141,239,0.15)]',
      text: 'text-[#5B8DEF]',
      border: 'border-[rgba(91,141,239,0.3)]',
      cardBg: 'from-[rgba(91,141,239,0.08)]',
    },
  }

  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-display text-display-md text-bone mb-4">按需付费，无月费压力</h2>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.1}>
          {pricingCards.map((card, i) => {
            const a = accentMap[card.accent]
            const isHighlight = card.accent === 'amber'
            return (
              <motion.div key={i} variants={staggerItem}>
                <div className={`relative rounded-xl p-6 h-full flex flex-col items-center text-center transition-all duration-300 ${
                  isHighlight
                    ? `bg-gradient-to-b ${a.cardBg} to-[rgba(44,45,54,0.6)] border ${a.border}`
                    : 'glass-card'
                }`}>
                  {card.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFB800] text-[#0D0D12] text-xs font-semibold px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${a.bg} ${a.text}`}>
                    {card.icon}
                  </div>
                  <h3 className="text-title-md text-bone mb-2">{card.title}</h3>
                  <p className="text-body-sm text-fog flex-1">{card.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </StaggerContainer>

        <FadeIn delay={0.3} className="text-center mt-10">
          <Link to="/pricing" className="btn-ghost inline-flex">
            查看完整充值方案
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 7 — Testimonials                                           */
/* ------------------------------------------------------------------ */

const testimonials = [
  {
    name: '张明',
    role: '社区便利店店主',
    avatar: '张',
    stars: 5,
    quote:
      '以前根本不知道哪里出了问题，AI 诊断帮我发现是饮料备货结构有问题，调整后营业额涨了 15%。',
  },
  {
    name: '李芳',
    role: '商圈折扣店店长',
    avatar: '李',
    stars: 5,
    quote:
      '选址功能太实用了！原本想租的铺子 AI 判定竞争度过高，帮我避了一个大坑。',
  },
  {
    name: '王强',
    role: '学校文具店老板',
    avatar: '王',
    stars: 5,
    quote:
      '就像请了一位大刘老师当顾问，报告里的改进建议一步步跟着做，三个月坪效提升了 30%。',
  },
]

function TestimonialsSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12] noise-overlay">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-display text-display-md text-bone mb-4">店主们怎么说</h2>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.15}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={staggerItem}>
              <div className="glass-card rounded-xl p-6 h-full flex flex-col relative overflow-hidden">
                <div className="text-6xl text-[rgba(255,184,0,0.08)] font-serif leading-none mb-2 select-none">"</div>
                <p className="text-body-lg text-cloud leading-relaxed mb-6 flex-1">{t.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFB800] to-[#E5A600] flex items-center justify-center text-[#0D0D12] font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-title-md text-bone">{t.name}</div>
                    <div className="text-body-sm text-fog">{t.role}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-accent text-amber-accent" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 8 — Final CTA                                              */
/* ------------------------------------------------------------------ */

function CTASection() {
  return (
    <section className="relative py-24 bg-[#0D0D12] overflow-hidden">
      {/* Top amber glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,184,0,0.05)] via-transparent to-transparent" />

      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="font-display text-display-lg text-bone mb-6">
            准备好让您的门店更赚钱了吗？
          </h2>
          <p className="text-body-lg text-fog mb-10 max-w-xl mx-auto">
            加入10,000+店主的行列，用AI数据驱动决策
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link to="/register" className="btn-primary py-4 px-12 text-lg">
              <Zap className="w-5 h-5" />
              立即免费注册，送100积分
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-fog">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-fog" />
              无需信用卡
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-fog" />
              注册送100积分
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-fog" />
              积分永久有效
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Landing Page                                                  */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  return (
    <div className="relative bg-[#0D0D12] text-slate-100">
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <ModulesSection />
      <HowItWorksSection />
      <DemoSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  )
}
