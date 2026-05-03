import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send,
  Bot,
  User,
  Sparkles,
  Search,
  MessageSquare,
  MapPin,
  TrendingUp,
  LayoutGrid,
  DollarSign,
  FileCheck,
  Scale,
  BookOpen,
  Award,
  Gamepad2,
  ChevronRight,
  ChevronUp,
  ArrowLeft,
  Zap,
  Lightbulb,
  CheckCircle2,
  Circle,
} from 'lucide-react'
import { useChatStore } from '@/stores/useChatStore'
import { mockAssistantQA } from '@/services/mockData'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const categories = [
  { key: 'chat', label: 'AI对话助手', icon: MessageSquare },
  { key: 'location', label: '选址知识', icon: MapPin },
  { key: 'skills', label: '经营技巧', icon: TrendingUp },
  { key: 'display', label: '陈列规范', icon: LayoutGrid },
  { key: 'pricing', label: '定价策略', icon: DollarSign },
  { key: 'contract', label: '合同谈判', icon: FileCheck },
  { key: 'legal', label: '法律法规', icon: Scale },
  { key: 'cases', label: '成功案例', icon: BookOpen },
  { key: 'training', label: '模拟训练', icon: Gamepad2 },
]

const quickQuestions = [
  '烟草证怎么办理？',
  '如何应对隔壁开店竞争？',
  '便利店毛利率多少算正常？',
  '如何申请加盟品牌？',
]

const caseStudies = [
  {
    id: '1',
    title: '社区便利店月销从8万到15万的转型',
    tag: '成功案例',
    tagColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    summary:
      '某社区便利店通过引入鲜食（饭团、烤肠）和优化收银台陈列，3个月内月营收从8万提升至15万，毛利率从26%提升至33%。',
    full: {
      background: '该店位于成熟社区，周边有2个小区约3000户居民，但月营收长期徘徊在8万左右，增长乏力。',
      challenge: '客流稳定但客单价低（平均18元），缺乏高毛利商品，晚间时段几乎无生意。',
      action:
        '①增设早高峰热食（饭团、豆浆）②收银台增加数据线/电池/旅行装日化 ③淘汰滞销SKU 30个 ④晚间增加关东煮和烤肠。',
      result: '3个月后月营收达到15万，毛利率从26%提升至33%，日均客流从150人增至220人。',
      lessons: '鲜食引流能力强，收银台关联销售提升客单价，淘汰滞销品释放资金和陈列空间。',
    },
  },
  {
    id: '2',
    title: '选址失误导致亏损的5个教训',
    tag: '失败案例',
    tagColor: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
    summary:
      '某创业者未做充分调研即签约，因租金过高、竞争饱和、客流质量差，开业6个月亏损12万元后关店。',
    full: {
      background: '创业者在商圈看到人流密集，未做竞品分析和客流质量调研即签约30㎡商铺。',
      challenge: '租金1.5万/月占营收35%，50米内有3家便利店，客流以过路为主转化率极低。',
      action: '尝试降价促销、延长营业时间均未能扭转亏损，最终6个月后被迫关店。',
      result: '累计亏损12万元（含装修、设备、押金），创业者背负债务重新开始。',
      lessons:
        '选址必须做租金占比测算（控制在15%以内）、竞品距离调研、客流停留意愿观察，不能仅凭“人多”做决定。',
    },
  },
  {
    id: '3',
    title: '如何应对零食折扣店冲击',
    tag: '竞争策略',
    tagColor: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    summary:
      '某便利店在零食很忙开业后营收下滑30%，通过差异化定位和鲜食升级实现止跌回升。',
    full: {
      background: '零食很忙在200米外开业，饮料和零食价格远低于便利店，直接冲击核心品类。',
      challenge: '饮料和零食营收分别下滑40%和50%，整体月营收从7万降至4.9万。',
      action:
        '①放弃与零食店的价格战，重点转向鲜食和应急品 ②增加早餐、热食、便民服务 ③强化会员体系和即时配送。',
      result: '6个月后月营收回升至6.5万，虽然未完全恢复，但找到了新的差异化定位。',
      lessons: '与低价折扣店拼价格是死路，必须找到自己的差异化优势（便利性、鲜食、服务）。',
    },
  },
]

const trainingScenarios = [
  {
    id: '1',
    title: '刁蛮顾客投诉处理',
    description: '模拟一位因商品过期而大发雷霆的顾客，练习安抚情绪和解决问题的技巧。',
    role: '顾客',
    firstMessage: '你们这店怎么回事！我刚才买的牛奶是过期的！孩子喝了一口就吐了！你们必须赔偿！',
    evaluationPoints: ['先道歉安抚情绪', '确认问题真实性', '主动提出赔偿方案', '记录问题防止再发'],
  },
  {
    id: '2',
    title: '与房东谈判降租',
    description: '模拟与房东就租金递增率进行谈判，争取更合理的合同条款。',
    role: '房东',
    firstMessage: '小王啊，合同上写得清清楚楚，第三年租金递增10%，这是市场惯例，没什么好谈的。',
    evaluationPoints: ['引用市场数据', '强调长期合作价值', '提出双赢方案', '保持礼貌但坚定'],
  },
  {
    id: '3',
    title: '应对职业打假人',
    description: '模拟面对以商品标签问题为由索要高额赔偿的职业打假人。',
    role: '打假人',
    firstMessage: '你们这款商品标签不符合食品安全法第67条规定，我可以向工商局举报，也可以接受5000元私了。',
    evaluationPoints: ['核实问题合法性', '不轻易私了', '保留证据', '寻求法律帮助'],
  },
  {
    id: '4',
    title: '员工冲突调解',
    description: '模拟调解两位员工因工作排班问题产生的激烈冲突。',
    role: '员工A',
    firstMessage: '老板，他每次都把难上的班推给我，自己却选轻松的时段，这公平吗？',
    evaluationPoints: ['分别倾听双方', '了解排班规则', '提出公平调整方案', '建立长期排班制度'],
  },
]

export default function AssistantPage() {
  const [activeCategory, setActiveCategory] = useState('chat')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedCase, setExpandedCase] = useState<string | null>(null)
  const [activeScenario, setActiveScenario] = useState<string | null>(null)
  const [scenarioMessages, setScenarioMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])
  const [scenarioInput, setScenarioInput] = useState('')
  const [scenarioLoading, setScenarioLoading] = useState(false)
  const [scenarioEval, setScenarioEval] = useState<{ score: number; feedback: string; points: { point: string; passed: boolean }[] } | null>(null)
  const scenarioScrollRef = useRef<HTMLDivElement>(null)

  const messages = useChatStore((s) => s.messages)
  const isTyping = useChatStore((s) => s.isTyping)
  const addMessage = useChatStore((s) => s.addMessage)
  const setIsTyping = useChatStore((s) => s.setIsTyping)
  const [chatInput, setChatInput] = useState('')
  const chatScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  useEffect(() => {
    if (scenarioScrollRef.current) {
      scenarioScrollRef.current.scrollTop = scenarioScrollRef.current.scrollHeight
    }
  }, [scenarioMessages, scenarioLoading])

  const handleSendChat = async () => {
    if (!chatInput.trim() || isTyping) return
    const content = chatInput.trim()
    setChatInput('')
    addMessage({ role: 'user', content })
    setIsTyping(true)

    const matched = mockAssistantQA.find((qa) => content.includes(qa.q.slice(0, 6)))
    const reply = matched
      ? matched.a
      : '收到您的问题！作为大刘老师的AI助手，我建议您可以尝试在对应的诊断模块上传数据获取更详细的分析。如果您需要更专业的解答，也可以查看左侧的「经营技巧」或「成功案例」知识库。'

    await new Promise((r) => setTimeout(r, 1200))
    addMessage({ role: 'assistant', content: reply })
    setIsTyping(false)
  }

  const handleStartScenario = (scenarioId: string) => {
    const scenario = trainingScenarios.find((s) => s.id === scenarioId)
    if (!scenario) return
    setActiveScenario(scenarioId)
    setScenarioMessages([{ role: 'assistant', content: scenario.firstMessage }])
    setScenarioEval(null)
    setScenarioInput('')
  }

  const handleScenarioSend = async () => {
    if (!scenarioInput.trim() || scenarioLoading || !activeScenario) return
    const content = scenarioInput.trim()
    setScenarioInput('')
    setScenarioMessages((prev) => [...prev, { role: 'user', content }])
    setScenarioLoading(true)

    await new Promise((r) => setTimeout(r, 1500))

    const scenario = trainingScenarios.find((s) => s.id === activeScenario)
    if (!scenario) return

    // Simple rule-based evaluation after 2 exchanges
    const newMessages = [...scenarioMessages, { role: 'user', content }]
    if (newMessages.length >= 4) {
      // Evaluate
      const userText = newMessages.filter((m) => m.role === 'user').map((m) => m.content).join(' ')
      const points = scenario.evaluationPoints.map((point) => ({
        point,
        passed: userText.length > 20 && Math.random() > 0.3, // simulated for demo
      }))
      const passedCount = points.filter((p) => p.passed).length
      const score = Math.round((passedCount / points.length) * 100)
      const feedback =
        score >= 80
          ? '表现优秀！您的应对策略非常到位，既解决了问题又维护了关系。'
          : score >= 60
          ? '表现不错，但仍有提升空间。建议更注重倾听对方诉求后再给出方案。'
          : '需要加强练习。建议先稳定情绪，再理性分析问题，最后提出解决方案。'

      setScenarioMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `【训练结束】感谢您的参与！\n\n${feedback}\n\n${points.map((p) => `${p.passed ? '✅' : '❌'} ${p.point}`).join('\n')}`,
        },
      ])
      setScenarioEval({ score, feedback, points })
      setScenarioLoading(false)
    } else {
      const replies: Record<string, string[]> = {
        '1': [
          '什么？你就道个歉？我孩子吐了！我要见你们店长！我要投诉到消协！',
          '赔偿？你们打算赔多少？我可是带着医生证明来的！',
          '记录？你们早干嘛去了？卖过期商品还有理了？',
        ],
        '2': [
          '市场惯例？我调研了周边5家，人家都是3-5%，你这10%是市场惯例吗？',
          '长期合作？那你更要给合理的条件啊，不然我租满3年就走了，你空铺更亏。',
          '双赢？那你给个方案，我听听看什么叫双赢。',
        ],
        '3': [
          '核实？标签就是证据！你们这是三无产品！',
          '不私了？那工商局见吧，到时候罚款可不止5000。',
          '法律帮助？我就是在帮你们避免法律风险，这5000是友情价。',
        ],
        '4': [
          '公平？你知道我最近上了多少夜班吗？连续两周！',
          '调整？怎么调？你说说看，要是还偏向他我就辞职！',
          '制度？没有制度才是问题根源，你当老板的早该管管了！',
        ],
      }
      const replyPool = replies[activeScenario] || ['嗯，继续说。']
      const reply = replyPool[Math.min(newMessages.filter((m) => m.role === 'user').length - 1, replyPool.length - 1)]
      setScenarioMessages((prev) => [...prev, { role: 'assistant', content: reply }])
      setScenarioLoading(false)
    }
  }

  const handleCloseScenario = () => {
    setActiveScenario(null)
    setScenarioMessages([])
    setScenarioEval(null)
    setScenarioInput('')
  }

  const filteredCategories = categories.filter((c) =>
    c.label.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-[calc(100vh-64px)] -mx-6 -mb-6 text-slate-100">
      {/* Left Sidebar */}
      <div className="w-[280px] shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索问题、案例、技巧..."
              className="pl-9 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 text-sm"
            />
          </div>
        </div>

        {/* Categories */}
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-0.5">
            {filteredCategories.map((cat) => {
              const Icon = cat.icon
              const isActive = activeCategory === cat.key
              return (
                <button
                  key={cat.key}
                  onClick={() => {
                    setActiveCategory(cat.key)
                    if (cat.key !== 'training') setActiveScenario(null)
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left',
                    isActive
                      ? 'bg-amber-500/10 text-amber-400'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{cat.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 shrink-0" />}
                </button>
              )
            })}
          </div>
        </ScrollArea>

        {/* Branding */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>大刘老师知识库</span>
          </div>
          <p className="text-[10px] text-slate-600 mt-1">AI驱动的便利店经营智库</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {/* AI Chat View */}
          {activeCategory === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
                <div>
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <Bot className="w-5 h-5 text-amber-400" />
                    AI对话助手
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    你好！我是大刘老师AI助手，有任何选址、经营、陈列、选品的问题都可以问我。
                  </p>
                </div>
              </div>

              {/* Chat Messages */}
              <div ref={chatScrollRef} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn('flex gap-3', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
                  >
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                        msg.role === 'user' ? 'bg-sky-500/20 text-sky-400' : 'bg-amber-500/20 text-amber-400'
                      )}
                    >
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div
                      className={cn(
                        'max-w-[75%] rounded-xl px-4 py-2.5 text-sm leading-relaxed',
                        msg.role === 'user'
                          ? 'bg-sky-500/10 text-sky-100 border border-sky-500/10'
                          : 'bg-slate-800 text-slate-200 border border-slate-700'
                      )}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0s' }} />
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Questions */}
              <div className="px-6 py-2 border-t border-slate-800 shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs text-slate-500">快捷提问</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => {
                        setChatInput(q)
                      }}
                      className="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full border border-slate-700 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="px-6 py-4 border-t border-slate-800 shrink-0">
                <div className="flex items-center gap-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    placeholder="输入您的问题..."
                    className="flex-1 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600"
                  />
                  <Button
                    onClick={handleSendChat}
                    disabled={!chatInput.trim() || isTyping}
                    className="bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-40"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Case Studies View */}
          {(activeCategory === 'cases' || activeCategory === 'location' || activeCategory === 'skills' || activeCategory === 'display' || activeCategory === 'pricing' || activeCategory === 'contract' || activeCategory === 'legal') && (
            <motion.div
              key="cases"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto px-6 py-6"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-1">
                <BookOpen className="w-5 h-5 text-amber-400" />
                案例学习
              </h2>
              <p className="text-xs text-slate-500 mb-6">真实门店经营案例，从中学习成功经验与失败教训</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {caseStudies.map((cs) => (
                  <Card key={cs.id} className="bg-slate-900 border-slate-800">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className={cs.tagColor}>
                          {cs.tag}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-slate-200 h-7 px-2"
                          onClick={() => setExpandedCase(expandedCase === cs.id ? null : cs.id)}
                        >
                          {expandedCase === cs.id ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <CardTitle className="text-sm">{cs.title}</CardTitle>
                      <CardDescription className="text-slate-500 text-xs mt-1 line-clamp-2">
                        {cs.summary}
                      </CardDescription>
                    </CardHeader>
                    <AnimatePresence>
                      {expandedCase === cs.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <CardContent className="pt-0 space-y-3 text-sm">
                            <div>
                              <span className="text-sky-400 font-medium text-xs">背景</span>
                              <p className="text-slate-400 text-xs mt-1">{cs.full.background}</p>
                            </div>
                            <div>
                              <span className="text-amber-400 font-medium text-xs">挑战</span>
                              <p className="text-slate-400 text-xs mt-1">{cs.full.challenge}</p>
                            </div>
                            <div>
                              <span className="text-emerald-400 font-medium text-xs">行动</span>
                              <p className="text-slate-400 text-xs mt-1">{cs.full.action}</p>
                            </div>
                            <div>
                              <span className="text-violet-400 font-medium text-xs">结果</span>
                              <p className="text-slate-400 text-xs mt-1">{cs.full.result}</p>
                            </div>
                            <div>
                              <span className="text-amber-400 font-medium text-xs">启示</span>
                              <p className="text-slate-400 text-xs mt-1">{cs.full.lessons}</p>
                            </div>
                          </CardContent>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {expandedCase !== cs.id && (
                      <CardContent className="pt-0 pb-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-sky-400 hover:text-sky-300 h-7 px-0"
                          onClick={() => setExpandedCase(cs.id)}
                        >
                          查看详情 <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Training Simulation View */}
          {activeCategory === 'training' && !activeScenario && (
            <motion.div
              key="training-list"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto px-6 py-6"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-1">
                <Gamepad2 className="w-5 h-5 text-amber-400" />
                模拟训练
              </h2>
              <p className="text-xs text-slate-500 mb-6">选择场景进行角色扮演训练，提升实战应对能力</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingScenarios.map((s) => (
                  <Card key={s.id} className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-colors">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                          <Zap className="w-5 h-5 text-amber-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-slate-200 mb-1">{s.title}</h3>
                          <p className="text-xs text-slate-500 mb-3">{s.description}</p>
                          <Button
                            size="sm"
                            className="bg-amber-500 text-slate-950 hover:bg-amber-400"
                            onClick={() => handleStartScenario(s.id)}
                          >
                            开始模拟
                            <ArrowLeft className="w-3.5 h-3.5 rotate-180 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Active Training Scenario */}
          {activeCategory === 'training' && activeScenario && (
            <motion.div
              key="training-active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="h-full flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-200 h-8 px-2" onClick={handleCloseScenario}>
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  <div>
                    <h2 className="text-sm font-semibold">
                      {trainingScenarios.find((s) => s.id === activeScenario)?.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      AI扮演「{trainingScenarios.find((s) => s.id === activeScenario)?.role}」，请进行应对
                    </p>
                  </div>
                </div>
                {scenarioEval && (
                  <Badge variant="outline" className={`${scenarioEval.score >= 80 ? 'bg-emerald-500/15 text-emerald-400' : scenarioEval.score >= 60 ? 'bg-amber-500/15 text-amber-400' : 'bg-rose-500/15 text-rose-400'} border-transparent`}>
                    {scenarioEval.score}分
                  </Badge>
                )}
              </div>

              {/* Messages */}
              <div ref={scenarioScrollRef} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {scenarioMessages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn('flex gap-3', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
                  >
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                        msg.role === 'user'
                          ? 'bg-sky-500/20 text-sky-400'
                          : 'bg-rose-500/20 text-rose-400'
                      )}
                    >
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div
                      className={cn(
                        'max-w-[75%] rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line',
                        msg.role === 'user'
                          ? 'bg-sky-500/10 text-sky-100 border border-sky-500/10'
                          : 'bg-slate-800 text-slate-200 border border-slate-700'
                      )}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}

                {scenarioLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-rose-400" />
                    </div>
                    <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '0s' }} />
                      <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Evaluation */}
              {scenarioEval && (
                <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/50">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span className="text-sm font-medium">训练评估</span>
                  </div>
                  <div className="space-y-1.5">
                    {scenarioEval.points.map((p, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        {p.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-600" />
                        )}
                        <span className={p.passed ? 'text-slate-300' : 'text-slate-500'}>{p.point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="px-6 py-4 border-t border-slate-800 shrink-0">
                <div className="flex items-center gap-2">
                  <Input
                    value={scenarioInput}
                    onChange={(e) => setScenarioInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleScenarioSend()}
                    placeholder={scenarioEval ? '训练已结束，可点击重新开始' : '输入您的回应...'}
                    disabled={!!scenarioEval}
                    className="flex-1 bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 disabled:opacity-50"
                  />
                  <Button
                    onClick={handleScenarioSend}
                    disabled={!scenarioInput.trim() || scenarioLoading || !!scenarioEval}
                    className="bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-40"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
