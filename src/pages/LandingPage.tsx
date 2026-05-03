import { lazy, Suspense, useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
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

  // Headline words for kinetic reveal
  const line1Words = ['AI', '懂你的店']
  const line2Words = ['让数据', '驱动', '经营决策']

  // Trust bar stats with count-up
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
            <div className="text-data-md text-amber-accent font-display">+{stat3.count}%</div>
            <div className="text-body-sm text-fog mt-1">平均提升营业额</div>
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
/*  Section 2 — Trust Strip (marquee)                                */
/* ------------------------------------------------------------------ */

function TrustStrip() {
  const stores = [
    '便利店', '小超市', '餐饮店', '药店', '茶饮店', '文具店',
    '烟酒店', '生鲜店', '烘焙店', '快餐店',
  ]

  const doubled = [...stores, ...stores]

  return (
    <section className="relative py-10 bg-[#0D0D12] border-y border-white/[0.04] overflow-hidden">
      <div className="text-center mb-6">
        <span className="text-caption text-fog tracking-widest">已有店主信赖我们的 AI 诊断</span>
      </div>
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
    title: 'AI 智能选址',
    desc: '街景扫描 + 商圈画像 + 租金评估，3分钟出选址报告',
  },
  {
    icon: Activity,
    title: '经营健康诊断',
    desc: '营业额异常归因 + 坪效分析 + 现金流预警',
  },
  {
    icon: Camera,
    title: '货架陈列诊断',
    desc: '拍照识别 SKU，黄金位检测，缺货/价签合规检查',
  },
  {
    icon: Layers,
    title: '智能选品优化',
    desc: '客群画像 + SKU 结构诊断 + 应季选品推荐',
  },
  {
    icon: Users,
    title: '客群行为分析',
    desc: '客流时段 + 购买路径 + RFM 分层 + 口碑情感',
  },
  {
    icon: FileText,
    title: '合同租约审核',
    desc: '条款解析 + 风险识别 + 租金对比 + 谈判话术',
  },
  {
    icon: ClipboardList,
    title: '诊断报告生成',
    desc: '一键汇总 10+ 维度诊断结果，PDF 导出可执行',
  },
  {
    icon: GraduationCap,
    title: '经营知识库',
    desc: 'RAG 问答 + 案例学习 + 模拟训练，持续赋能店主',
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
            从选址到经营、从陈列到选品，AI 驱动的完整诊断闭环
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
                      10积分/次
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
    desc: '拍照上传门店照片或语音描述经营问题，AI 自动识别关键信息',
    icon: <Camera className="w-6 h-6 text-amber-accent" />,
  },
  {
    num: 2,
    title: 'AI 分析',
    desc: '大模型 10+ 维度智能评估，精准定位问题根源与改进空间',
    icon: <Zap className="w-6 h-6 text-amber-accent" />,
  },
  {
    num: 3,
    title: '获取方案',
    desc: '生成专业诊断报告与可执行优化方案，立即可落地执行',
    icon: <ClipboardList className="w-6 h-6 text-amber-accent" />,
  },
]

function HowItWorksSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="text-caption text-amber-accent tracking-widest mb-4 block">简单三步</span>
          <h2 className="font-display text-display-md text-bone mb-4">三步完成门店诊断</h2>
          <p className="text-body-lg text-fog max-w-xl mx-auto">
            无需专业知识，AI 引导式操作，快速获得专业诊断结果
          </p>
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

                  <h3 className="text-title-md text-bone mb-3">{step.title}</h3>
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
/*  Section 5 — Live Demo Preview                                     */
/* ------------------------------------------------------------------ */

function DemoSection() {
  return (
    <section id="demo" className="relative py-24 bg-[#0D0D12] noise-overlay">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <FadeIn>
            <span className="text-caption text-amber-accent tracking-widest mb-4 block">实时演示</span>
            <h2 className="font-display text-display-md text-bone mb-4">
              3分钟体验AI门店诊断
            </h2>
            <p className="text-body-lg text-fog mb-6 leading-relaxed">
              上传一张门店货架照片，AI 在数秒内完成 SKU 识别、陈列评分、黄金位置检测，
              并给出具体的优化建议。无需专业知识，即可获得专业级诊断。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                '自动识别货架上的所有 SKU 商品',
                '检测陈列是否符合黄金位置原则',
                '评估整体陈列评分并给出改进建议',
                '生成可执行的行动计划',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-cloud">
                  <CheckCircle2 className="w-5 h-5 text-amber-accent shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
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
    title: '注册送 100 积分',
    desc: '可免费体验 10 次完整诊断',
    highlight: false,
    icon: <Star className="w-5 h-5" />,
  },
  {
    title: '¥100 得 120 积分',
    desc: '充越多送越多，单次低至 ¥8.3',
    highlight: true,
    badge: '推荐',
    icon: <Zap className="w-5 h-5" />,
  },
  {
    title: '积分永久有效',
    desc: '永不过期，随时可用，安心充值',
    highlight: false,
    icon: <Shield className="w-5 h-5" />,
  },
]

function PricingSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="text-caption text-amber-accent tracking-widest mb-4 block">灵活定价</span>
          <h2 className="font-display text-display-md text-bone mb-4">按需付费，无月费压力</h2>
          <p className="text-body-lg text-fog max-w-xl mx-auto">
            不用充值大额月费，按诊断次数消费，灵活又划算
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.1}>
          {pricingCards.map((card, i) => (
            <motion.div key={i} variants={staggerItem}>
              <div className={`relative rounded-xl p-6 h-full flex flex-col items-center text-center transition-all duration-300 ${
                card.highlight
                  ? 'bg-gradient-to-b from-[rgba(255,184,0,0.08)] to-[rgba(44,45,54,0.6)] border border-[rgba(255,184,0,0.3)]'
                  : 'glass-card'
              }`}>
                {card.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFB800] text-[#0D0D12] text-xs font-semibold px-3 py-1 rounded-full">
                    {card.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  card.highlight ? 'bg-[rgba(255,184,0,0.15)] text-amber-accent' : 'bg-white/[0.04] text-cloud'
                }`}>
                  {card.icon}
                </div>
                <h3 className="text-title-md text-bone mb-2">{card.title}</h3>
                <p className="text-body-sm text-fog flex-1">{card.desc}</p>
              </div>
            </motion.div>
          ))}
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
/*  Section 7 — Customer Testimonials                                */
/* ------------------------------------------------------------------ */

const testimonials = [
  {
    name: '王建国',
    role: '便利店店主',
    avatar: '王',
    stars: 5,
    quote:
      '用了这个AI诊断系统后，我发现自己的货架陈列问题很大。按照系统建议调整后，当月销售额提升了18%，真的太实用了！',
  },
  {
    name: '李秀英',
    role: '社区超市老板',
    avatar: '李',
    stars: 5,
    quote:
      '选址评估功能帮我避开了一个人流量看似不错但实际消费力很差的铺位，省下的转让费就够我用好几年了。',
  },
  {
    name: '张小明',
    role: '连锁茶饮店运营',
    avatar: '张',
    stars: 5,
    quote:
      '我们团队用这个系统给20多家门店做了诊断，每一家都找到了具体的改进点。AI分析比人工巡检效率高太多了。',
  },
]

function TestimonialsSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12] noise-overlay">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="text-caption text-amber-accent tracking-widest mb-4 block">用户反馈</span>
          <h2 className="font-display text-display-md text-bone mb-4">店主们的真实评价</h2>
          <p className="text-body-lg text-fog max-w-xl mx-auto">
            听听他们如何用 AI 数据驱动门店经营决策
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.15}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={staggerItem}>
              <div className="glass-card rounded-xl p-6 h-full flex flex-col relative overflow-hidden">
                <div className="text-6xl text-[rgba(255,184,0,0.08)] font-serif leading-none mb-2 select-none">"</div>
                <p className="text-sm text-cloud leading-relaxed mb-6 flex-1">{t.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB800] to-[#E5A600] flex items-center justify-center text-[#0D0D12] font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-bone">{t.name}</div>
                    <div className="text-xs text-fog">{t.role}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-accent text-amber-accent" />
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
            加入 10,000+ 店主的行列，用 AI 数据驱动决策
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link to="/register" className="btn-primary py-4 px-10 text-lg">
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
