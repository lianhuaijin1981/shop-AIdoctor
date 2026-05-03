import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Check,
  Sparkles,
  Zap,
  HelpCircle,
  Wallet,
  Coins,
  ArrowRight,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import {
  Card,
  CardContent,
  CardHeader,
} from '../ui/card'
import { Badge } from '../ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion'
import { RECHARGE_TIERS, CREDIT_COSTS, FEATURE_CATEGORIES } from '../../app/billingConstants'
import { useCreditStore } from '../../stores/useCreditStore'

const FAQ_ITEMS = [
  {
    question: '积分是如何消费的？',
    answer: '每次使用AI诊断功能时扣除相应积分。AI选址评估、经营诊断、货架陈列、选品优化、客群分析、合同审核各需10积分/次；AI诊断报告需20积分/次；AI助手对话仅需2积分/次。',
  },
  {
    question: '充值档位有什么区别？',
    answer: '充值档位主要区别在于赠送积分比例。充越多送越多：¥50送10积分，¥100送20积分（最推荐），¥200送60积分，¥500送250积分，¥1000送1000积分。积分永久有效。',
  },
  {
    question: '积分会过期吗？可以退款吗？',
    answer: '积分永久有效，不会过期。支持随时退款，未使用的积分余额可全额退还，无需任何理由。',
  },
  {
    question: '如何获得免费积分？',
    answer: '注册即送100积分（可免费体验10次AI诊断）。每日签到+2积分，分享朋友圈+5积分，邀请好友注册+20积分。参加平台活动还可获得 bonus 积分。',
  },
  {
    question: '100积分可以用多久？',
    answer: '100积分 = 10次AI诊断（选址/经营/货架/选品/客群/合同），或5次诊断报告，或50次AI助手对话。注册赠送的100积分足够充分体验全部核心功能。',
  },
  {
    question: '数据安全如何保障？',
    answer: '我们采用银行级加密技术保护您的数据，所有数据传输均通过SSL加密，云端备份，多端实时同步，确保您的经营数据安全无忧。',
  },
]

export default function PricingPage() {
  const navigate = useNavigate()
  const credits = useCreditStore((s) => s.credits)
  const recharge = useCreditStore((s) => s.recharge)
  const [selectedTier, setSelectedTier] = useState<string | null>(null)

  const handleRecharge = (tierId: string) => {
    setSelectedTier(tierId)
    recharge(tierId)
    // In real app, would redirect to payment
    setTimeout(() => {
      navigate('/app')
    }, 800)
  }

  const colorClasses: Record<string, { text: string; border: string; bg: string; iconBg: string; badge: string }> = {
    slate: { text: 'text-slate-300', border: 'border-slate-700/50', bg: 'bg-slate-900', iconBg: 'bg-slate-500/15', badge: 'bg-slate-700 text-slate-300' },
    sky: { text: 'text-sky-400', border: 'border-sky-700/40', bg: 'bg-sky-950/30', iconBg: 'bg-sky-500/15', badge: 'bg-sky-500/20 text-sky-400' },
    amber: { text: 'text-amber-400', border: 'border-amber-500/60', bg: 'bg-amber-950/30', iconBg: 'bg-amber-500/15', badge: 'bg-amber-500/20 text-amber-400' },
    emerald: { text: 'text-emerald-400', border: 'border-emerald-700/40', bg: 'bg-emerald-950/30', iconBg: 'bg-emerald-500/15', badge: 'bg-emerald-500/20 text-emerald-400' },
    violet: { text: 'text-violet-400', border: 'border-violet-700/40', bg: 'bg-violet-950/30', iconBg: 'bg-violet-500/15', badge: 'bg-violet-500/20 text-violet-400' },
    rose: { text: 'text-rose-400', border: 'border-rose-700/40', bg: 'bg-rose-950/30', iconBg: 'bg-rose-500/15', badge: 'bg-rose-500/20 text-rose-400' },
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">纯积分制 · 按需付费</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-3">
            注册即送100积分，用多少付多少
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto mb-4">
            无月费 · 无订阅 · 积分永久有效 · 随时退款
          </p>
          <p className="text-amber-400 font-semibold text-lg">
            当前余额：{credits} 积分
          </p>
        </div>
      </div>

      {/* Credit Costs */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <Coins className="w-5 h-5 text-amber-400" />
          积分消费标准
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {CREDIT_COSTS.map((cost) => (
            <div
              key={cost.module}
              className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex items-center justify-between"
            >
              <div>
                <div className="text-sm font-medium text-slate-200">{cost.label}</div>
                <div className="text-xs text-slate-500">{cost.cost}积分/次</div>
              </div>
              <Badge className="bg-amber-500/20 text-amber-400 border-0 text-xs">
                {cost.cost}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Recharge Tiers */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <h2 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-amber-400" />
          积分充值档位
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {RECHARGE_TIERS.map((tier) => {
            const colors = colorClasses[tier.color] || colorClasses.slate
            const total = tier.credits + tier.bonus
            const isRecommended = tier.recommended
            return (
              <Card
                key={tier.id}
                className={cn(
                  'relative overflow-hidden transition-all duration-300',
                  isRecommended
                    ? 'border-2 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'border border-slate-800 hover:border-slate-700'
                )}
              >
                {isRecommended && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-gradient-to-l from-amber-500 to-amber-600 text-slate-950 text-xs font-bold px-3 py-1 rounded-bl-lg">
                      最超值
                    </div>
                  </div>
                )}
                <CardHeader className="pb-3 pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className={cn('w-5 h-5', colors.text)} />
                    <span className={cn('text-sm font-medium', colors.text)}>
                      {tier.label}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-100">¥{tier.amount}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    获得 {total} 积分
                  </p>
                  {tier.bonus > 0 && (
                    <p className={cn('text-xs font-medium', colors.text)}>
                      含赠送 {tier.bonus} 积分
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <Button
                    className={cn(
                      'w-full font-medium',
                      isRecommended
                        ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    )}
                    onClick={() => handleRecharge(tier.id)}
                    disabled={selectedTier === tier.id}
                  >
                    {selectedTier === tier.id ? '处理中...' : '立即充值'}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Feature Categories */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <h2 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          全部权益一览
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-slate-900 border border-slate-800 rounded-lg p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">{cat.title}</h3>
                  <p className="text-xs text-slate-500">{cat.features.length} 项权益</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {cat.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-sm text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-center gap-2 mb-8">
          <HelpCircle className="w-5 h-5 text-slate-400" />
          <h2 className="text-xl font-semibold text-slate-100">常见问题</h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-slate-900 border border-slate-800 rounded-lg px-4 data-[state=open]:border-slate-700"
              >
                <AccordionTrigger className="text-sm text-slate-200 hover:text-slate-100 py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-400 pb-4 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  )
}
