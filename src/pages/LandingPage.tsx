import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MapPin,
  Activity,
  Camera,
  Layers,
  Users,
  FileText,
  ClipboardList,
  GraduationCap,
  ArrowUp,
  Store,
  Star,
  CheckCircle2,
  ChevronRight,
  Play,
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router'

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
      transition={{ duration: 0.6, delay, ease: 'easeOut' as const }}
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
/*  Section 1 — Hero                                                  */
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

  const headlineWords = ['AI', '驱动的', '线下门店', '智能诊断系统']

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#0D0D12]"
    >
      <Suspense
        fallback={
          <div className="absolute inset-0 bg-[#0D0D12]">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_#FFB800_0%,transparent_70%)]" />
          </div>
        }
      >
        <ParticleField />
      </Suspense>

      <div
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,184,0,0.08), transparent 60%)`,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Badge
            variant="outline"
            className="mb-6 px-4 py-1.5 text-sm border-amber-500/30 text-amber-400 bg-amber-500/10 backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            像大刘老师一样诊断门店
          </Badge>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
          {headlineWords.map((word, i) => (
            <motion.span
              key={i}
              className={word === '智能诊断系统' ? 'text-amber-400' : 'inline-block'}
              initial={{ opacity: 0, y: 40, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: 'easeOut' as const }}
              style={{ display: 'inline-block', marginRight: '0.25em' }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          通过AI对线下门店进行选址评估、经营诊断、问题归因、优化建议
          <br className="hidden sm:block" />
          让每一位店主都能像大刘老师一样专业
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Link to="/register">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-8 py-6 text-base shadow-lg shadow-amber-500/20 transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              <Zap className="w-5 h-5 mr-2" />
              立即免费体验
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-6 text-base backdrop-blur-sm"
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Play className="w-5 h-5 mr-2" />
            观看演示
          </Button>
        </motion.div>

        {/* Floating metric cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            {
              icon: <MapPin className="w-5 h-5 text-amber-400" />,
              title: '选址评分',
              value: '82/100',
              sub: '综合商圈潜力评估',
              color: 'amber',
            },
            {
              icon: <ArrowUp className="w-5 h-5 text-emerald-400" />,
              title: '毛利率提升',
              value: '23%',
              sub: '平均优化效果',
              color: 'emerald',
            },
            {
              icon: <Store className="w-5 h-5 text-sky-400" />,
              title: '诊断门店',
              value: '10,000+',
              sub: '已服务店主数量',
              color: 'sky',
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.5 + i * 0.15 }}
              className={`group relative rounded-xl border border-slate-800/60 bg-slate-900/40 backdrop-blur-xl p-5 text-left hover:border-${card.color}-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-${card.color}-500/10`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-lg bg-${card.color}-500/15 flex items-center justify-center`}>
                  {card.icon}
                </div>
                <span className="text-sm text-slate-400">{card.title}</span>
              </div>
              <div className={`text-2xl font-bold text-${card.color}-400`}>{card.value}</div>
              <div className="text-xs text-slate-500 mt-1">{card.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0D12] to-transparent z-10" />
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 2 — Trust Strip (marquee)                                */
/* ------------------------------------------------------------------ */

function TrustStrip() {
  const stores = [
    '便利店', '小超市', '餐饮店', '社区零售', '药店', '茶饮店', '文具店', '烟酒店',
    '母婴店', '生鲜店', '烘焙店', '五金店',
  ]

  return (
    <section className="relative py-10 bg-[#0D0D12] border-y border-slate-800/40 overflow-hidden">
      <div className="text-center mb-6">
        <span className="text-xs uppercase tracking-widest text-slate-500">已服务门店类型</span>
      </div>
      <div className="relative flex overflow-x-hidden group">
        <div className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...stores, ...stores].map((s, i) => (
            <span
              key={i}
              className="mx-6 text-lg font-medium text-slate-600 hover:text-amber-500/60 transition-colors duration-300 cursor-default"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex absolute top-0 animate-marquee2 whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...stores, ...stores].map((s, i) => (
            <span
              key={i}
              className="mx-6 text-lg font-medium text-slate-600 hover:text-amber-500/60 transition-colors duration-300 cursor-default"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 3 — 8 Core Modules Grid                                  */
/* ------------------------------------------------------------------ */

const modules = [
  {
    icon: MapPin,
    title: 'AI智能选址评估',
    desc: '拍照+语音→商圈画像+选址评分',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Activity,
    title: 'AI经营健康诊断',
    desc: '数据问诊→异常归因→优化方案',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
  },
  {
    icon: Camera,
    title: 'AI货架陈列诊断',
    desc: '拍照→SKU识别→黄金位检测',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
  },
  {
    icon: Layers,
    title: 'AI智能选品优化',
    desc: '客群画像→SKU结构→定价建议',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Users,
    title: 'AI客群行为分析',
    desc: '客流时段→RFM分层→流失预警',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: FileText,
    title: 'AI合同/租约审核',
    desc: 'PDF上传→条款解析→风险识别',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
  {
    icon: ClipboardList,
    title: 'AI诊断报告生成',
    desc: '一键汇总→PDF导出→行动计划',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: GraduationCap,
    title: 'AI经营知识库',
    desc: 'RAG问答→案例学习→模拟训练',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
  },
]

function ModulesSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-slate-700 text-slate-400">
            <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
            核心功能模块
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            8大AI模块，覆盖门店经营全链路
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            从选址到经营、从陈列到选品，AI驱动的完整诊断闭环
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {modules.map((m, i) => {
            const Icon = m.icon
            return (
              <motion.div key={i} variants={staggerItem}>
                <Card className="group bg-slate-900/50 border-slate-800/60 hover:border-amber-500/40 hover:bg-slate-900/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/5 cursor-pointer h-full">
                  <CardContent className="p-6 flex flex-col items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${m.bg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className={`w-6 h-6 ${m.color}`} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1 group-hover:text-amber-400 transition-colors">
                        {m.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
                    </div>
                    <div className="mt-auto pt-2 flex items-center text-xs text-slate-600 group-hover:text-amber-500/70 transition-colors">
                      了解详情 <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 4 — How It Works (3 steps)                               */
/* ------------------------------------------------------------------ */

function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      title: '上传/描述',
      desc: '拍照上传门店照片或语音描述经营问题，AI自动识别关键信息',
      icon: <Camera className="w-6 h-6 text-amber-400" />,
    },
    {
      num: '02',
      title: 'AI分析',
      desc: '大模型智能分析，从10+维度进行全面评估，精准定位问题根源',
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
    },
    {
      num: '03',
      title: '获取方案',
      desc: '生成专业级诊断报告与可执行优化方案，立即可落地执行',
      icon: <ClipboardList className="w-6 h-6 text-amber-400" />,
    },
  ]

  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-slate-700 text-slate-400">
            三步完成诊断
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            像大刘老师一样，3步完成门店诊断
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            无需专业知识，AI引导式操作，快速获得专业诊断结果
          </p>
        </FadeIn>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-20 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-amber-500/30 via-amber-500/60 to-amber-500/30" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 mb-6">
                    <span className="text-lg font-bold text-slate-950">{step.num}</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-xs">{step.desc}</p>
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
/*  Section 5 — Live Demo Preview                                    */
/* ------------------------------------------------------------------ */

function DemoSection() {
  return (
    <section id="demo" className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <Badge variant="outline" className="mb-4 border-amber-500/30 text-amber-400 bg-amber-500/10">
              <Play className="w-3.5 h-3.5 mr-1.5" />
              实时演示
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              3分钟体验AI门店诊断
            </h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              上传一张门店货架照片，AI在数秒内完成SKU识别、陈列评分、黄金位置检测，
              并给出具体的优化建议。无需专业知识，即可获得大刘老师级别的专业诊断。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                '自动识别货架上的所有SKU商品',
                '检测陈列是否符合黄金位置原则',
                '评估整体陈列评分并给出改进建议',
                '生成可执行的行动计划',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/app">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-6"
              >
                立即体验完整功能
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden border border-slate-800/60 bg-slate-900/50 backdrop-blur-sm">
              <div className="relative">
                <img
                  src="/hero-shelf.jpg"
                  alt="门店货架演示"
                  className="w-full h-auto object-cover opacity-90"
                />
                {/* Floating bounding boxes */}
                <div className="absolute top-[15%] left-[10%] w-[25%] h-[18%] border-2 border-amber-500/70 rounded-lg">
                  <Badge className="absolute -top-6 left-0 bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.5">
                    可乐 6瓶装
                  </Badge>
                </div>
                <div className="absolute top-[40%] left-[35%] w-[20%] h-[15%] border-2 border-amber-500/70 rounded-lg">
                  <Badge className="absolute -top-6 left-0 bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.5">
                    薯片组合
                  </Badge>
                </div>
                <div className="absolute top-[60%] left-[60%] w-[18%] h-[12%] border-2 border-amber-500/70 rounded-lg">
                  <Badge className="absolute -top-6 left-0 bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.5">
                    饮料陈列
                  </Badge>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-sky-500/30 text-sky-400">
                      <Camera className="w-3 h-3 mr-1" />
                      识别 35 个 SKU
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">陈列评分</span>
                    <span className="text-xl font-bold text-amber-400">82/100</span>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-800/50 border border-slate-700/50 p-3">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <div className="text-sm text-slate-300">
                      <span className="text-amber-400 font-medium">优化建议：</span>
                      可乐应上移至1.2m黄金区域，预计可提升15%销售额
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
/*  Section 6 — Customer Testimonials                                */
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
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-slate-700 text-slate-400">
            用户反馈
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            10,000+ 店主的共同选择
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            听听他们如何用AI数据驱动门店经营决策
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={staggerItem}>
              <Card className="bg-slate-900/50 border-slate-800/60 hover:border-slate-700 transition-all duration-300 h-full relative overflow-hidden">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="text-6xl text-amber-500/10 font-serif leading-none mb-2">"</div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">{t.quote}</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-800/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold text-sm">
                      {t.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.stars }).map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 7 — Pricing Teaser                                         */
/* ------------------------------------------------------------------ */

const plans = [
  {
    name: '免费版',
    price: '¥0',
    period: '/月',
    desc: '适合个体店主体验',
    features: ['每月3次诊断', '基础选址评估', '标准报告导出', '社区问答支持'],
    cta: '免费开始',
    popular: false,
  },
  {
    name: '专业版',
    price: '¥99',
    period: '/月',
    desc: '适合中小型门店',
    features: ['无限次诊断', '高级选址模型', 'PDF报告+行动计划', '优先客服支持', '历史数据对比'],
    cta: '立即升级',
    popular: true,
  },
  {
    name: '企业版',
    price: '定制',
    period: '',
    desc: '适合连锁品牌',
    features: ['多门店管理', 'API对接', '专属AI模型', '私有化部署', '专属客户经理'],
    cta: '联系销售',
    popular: false,
  },
]

function PricingSection() {
  return (
    <section className="relative py-24 bg-[#0D0D12]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-amber-500/30 text-amber-400 bg-amber-500/10">
            <Zap className="w-3.5 h-3.5 mr-1.5" />
            灵活定价
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            注册即送100积分，免费体验全部功能
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            从免费体验到企业定制，满足不同规模门店的需求
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div key={i} variants={staggerItem}>
              <Card
                className={`relative h-full ${
                  plan.popular
                    ? 'border-amber-500/40 bg-gradient-to-b from-amber-500/5 to-slate-900/50'
                    : 'border-slate-800/60 bg-slate-900/50'
                } transition-all duration-300 hover:-translate-y-1`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-xs px-3 py-1">
                    最受欢迎
                  </Badge>
                )}
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm text-slate-500">{plan.period}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
                  </div>
                  <ul className="space-y-3 mb-6 flex-1">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2 text-sm text-slate-400">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/pricing" className="mt-auto">
                    <Button
                      variant={plan.popular ? 'default' : 'outline'}
                      className={`w-full ${
                        plan.popular
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 8 — Final CTA                                            */
/* ------------------------------------------------------------------ */

function CTASection() {
  return (
    <section className="relative py-24 bg-[#0D0D12] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-transparent to-transparent" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            准备好让您的门店更赚钱了吗？
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto">
            加入10,000+店主的行列，用AI数据驱动决策，像大刘老师一样专业经营
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link to="/register">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-10 py-7 text-lg shadow-xl shadow-amber-500/20 transition-all hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
              >
                <Zap className="w-5 h-5 mr-2" />
                立即免费注册
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-slate-600" />
              无需信用卡
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-slate-600" />
              注册送100积分
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-slate-600" />
              随时取消
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section 9 — Footer                                               */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="relative bg-[#0a0a0f] border-t border-slate-800/40 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-slate-950" />
              </div>
              <span className="text-lg font-bold text-white">店智 AI</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              AI驱动的线下门店智能诊断系统
              <br />
              像大刘老师一样专业经营
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">产品功能</h4>
            <ul className="space-y-2.5">
              {['智能选址', '经营诊断', '货架分析', '选品优化', '客群分析'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-500 hover:text-amber-400 transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">资源中心</h4>
            <ul className="space-y-2.5">
              {['使用指南', '案例研究', 'API文档', '更新日志', '帮助中心'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-500 hover:text-amber-400 transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">联系我们</h4>
            <ul className="space-y-2.5">
              {['support@dianzhi.ai', '400-888-9999', '北京市朝阳区'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-500">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © 2025 店智 AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['隐私政策', '服务条款', 'ICP备案'].map((item) => (
              <span key={item} className="text-xs text-slate-600 hover:text-slate-400 transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Landing Page                                                 */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  return (
    <div className="relative bg-[#0D0D12] text-slate-100">
      <HeroSection />
      <TrustStrip />
      <ModulesSection />
      <HowItWorksSection />
      <DemoSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  )
}
