import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Check,
  X,
  Sparkles,
  Zap,
  Building2,
  HelpCircle,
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
import {
  TIER_LABELS,
  TIER_PRICES,
  TIER_PRICES_YEARLY,
  COMPARISON_FEATURES,
  MODULE_TO_FEATURE,
} from '../../app/billingConstants'
import { useBillingStore } from '../../stores/useBillingStore'

const FREE_FEATURES = [
  '基础选址评估',
  '基础经营诊断',
  '货架陈列诊断',
  '3次/月 AI分析',
  '1个店铺',
  '基础报告',
]

const FREE_LIMITATIONS = [
  '合同审核',
  '客群分析',
  '选品优化',
  '高级报告',
]

const PRO_FEATURES = [
  '全部8个AI诊断模块',
  '无限次AI分析',
  '3个店铺管理',
  '完整诊断报告',
  'PDF导出',
  '优先AI响应',
  '邮件支持',
]

const ENTERPRISE_FEATURES = [
  '全部专业版功能',
  '无限店铺管理',
  'API接口访问',
  '定制诊断模型',
  '专属客服',
  '数据导出',
  '团队协作',
]

const FAQ_ITEMS = [
  {
    question: '免费版和专业版有什么区别？',
    answer: '免费版每月可使用3次AI分析，支持4个基础诊断模块（选址评估、经营诊断、货架陈列、AI助手），仅限1个店铺。专业版提供无限次AI分析，解锁全部8个诊断模块，支持3个店铺管理，并可导出PDF报告。',
  },
  {
    question: '年付和月付有什么区别？',
    answer: '选择年付可以享受8折优惠，专业版年付仅需¥79/月（原价¥99/月），企业版年付仅需¥399/月（原价¥499/月）。年付在节省费用的同时，享有与月付完全相同的功能。',
  },
  {
    question: '可以随时升级或降级吗？',
    answer: '是的，您可以随时升级或降级您的套餐。升级后立即生效，费用按剩余天数比例计算。降级将在当前计费周期结束后生效。',
  },
  {
    question: '如何取消订阅？',
    answer: '您可以在"订阅管理"页面随时取消订阅。取消后，您仍可在当前计费周期结束前使用全部功能，到期后自动降级为免费版。',
  },
  {
    question: '企业版支持定制开发吗？',
    answer: '是的，企业版支持定制诊断模型和API接口访问。您可以联系我们的销售团队，根据您的具体业务需求进行定制开发。',
  },
  {
    question: '数据安全如何保障？',
    answer: '我们采用银行级加密技术保护您的数据，所有数据传输均通过SSL加密。企业版用户还可选择数据私有化部署方案，确保数据完全自主可控。',
  },
]

export default function PricingPage() {
  const navigate = useNavigate()
  const [isYearly, setIsYearly] = useState(false)
  const upgrade = useBillingStore((s) => s.upgrade)
  const currentTier = useBillingStore((s) => s.tier)

  const handleUpgrade = (tier: 'free' | 'pro' | 'enterprise') => {
    upgrade(tier)
    if (tier !== 'free') {
      navigate('/app')
    }
  }

  const proPrice = isYearly ? TIER_PRICES_YEARLY.pro : TIER_PRICES.pro
  const enterprisePrice = isYearly ? TIER_PRICES_YEARLY.enterprise : TIER_PRICES.enterprise

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-3">
            选择适合您的方案
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto mb-8">
            从免费版开始，随时升级解锁更多AI诊断能力，助力您的店铺经营
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full bg-slate-900 border border-slate-800">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-all',
                !isYearly
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              )}
            >
              月付
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2',
                isYearly
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              )}
            >
              年付
              <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 text-xs border-0">
                省20%
              </Badge>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Free Tier */}
          <Card className="relative bg-slate-900 border-slate-800 overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-400">
                  {TIER_LABELS.free}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-slate-100">¥0</span>
                <span className="text-sm text-slate-500">/月</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                适合个人用户体验核心功能
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {FREE_FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-800">
                {FREE_LIMITATIONS.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <X className="w-4 h-4 text-slate-700 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-100"
                onClick={() => handleUpgrade('free')}
                disabled={currentTier === 'free'}
              >
                {currentTier === 'free' ? '当前方案' : '免费开始'}
              </Button>
            </CardContent>
          </Card>

          {/* Pro Tier */}
          <Card className="relative bg-slate-900 border-amber-500/50 overflow-hidden ring-1 ring-amber-500/20">
            {/* Badge */}
            <div className="absolute top-0 right-0">
              <div className="bg-gradient-to-l from-amber-500 to-amber-600 text-slate-950 text-xs font-bold px-4 py-1 rounded-bl-lg">
                最受欢迎
              </div>
            </div>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-medium text-amber-400">
                  {TIER_LABELS.pro}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-slate-100">
                  ¥{proPrice}
                </span>
                <span className="text-sm text-slate-500">/月</span>
              </div>
              {isYearly && (
                <p className="text-xs text-emerald-400 mt-1">
                  年付价格，总计 ¥{proPrice * 12}/年
                </p>
              )}
              <p className="text-xs text-slate-500 mt-2">
                适合认真经营的店主，解锁全部AI能力
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {PRO_FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
              <Button
                className="w-full mt-4 bg-amber-500 text-slate-950 hover:bg-amber-400 font-medium"
                onClick={() => handleUpgrade('pro')}
                disabled={currentTier === 'pro'}
              >
                {currentTier === 'pro' ? '当前方案' : '立即升级'}
              </Button>
            </CardContent>
          </Card>

          {/* Enterprise Tier */}
          <Card className="relative overflow-hidden border-0">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-slate-900 to-slate-900" />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent" />
            <div className="relative">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="w-5 h-5 text-violet-400" />
                  <span className="text-sm font-medium text-violet-400">
                    {TIER_LABELS.enterprise}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-100">
                    ¥{enterprisePrice}
                  </span>
                  <span className="text-sm text-slate-500">/月</span>
                </div>
                {isYearly && (
                  <p className="text-xs text-emerald-400 mt-1">
                    年付价格，总计 ¥{enterprisePrice * 12}/年
                  </p>
                )}
                <p className="text-xs text-slate-500 mt-2">
                  适合连锁品牌和大型企业
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {ENTERPRISE_FEATURES.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-violet-400 shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-4 bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400 font-medium"
                  onClick={() => handleUpgrade('enterprise')}
                  disabled={currentTier === 'enterprise'}
                >
                  {currentTier === 'enterprise' ? '当前方案' : '联系销售'}
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-slate-100 text-center mb-8">
            功能对比
          </h2>
          <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">功能</th>
                    <th className="text-center px-6 py-4 text-sm font-medium text-slate-400">{TIER_LABELS.free}</th>
                    <th className="text-center px-6 py-4 text-sm font-medium text-amber-400">{TIER_LABELS.pro}</th>
                    <th className="text-center px-6 py-4 text-sm font-medium text-violet-400">{TIER_LABELS.enterprise}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {COMPARISON_FEATURES.map((row) => (
                    <tr key={row.key} className="hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-300">{row.label}</td>
                      <td className="px-6 py-4 text-center text-sm">
                        {typeof row.free === 'boolean' ? (
                          row.free ? (
                            <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                          ) : (
                            <X className="w-4 h-4 text-slate-700 mx-auto" />
                          )
                        ) : (
                          <span className={row.free === '3次/月' ? 'text-slate-400' : 'text-slate-400'}>
                            {row.free}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-sm">
                        {typeof row.pro === 'boolean' ? (
                          row.pro ? (
                            <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                          ) : (
                            <X className="w-4 h-4 text-slate-700 mx-auto" />
                          )
                        ) : (
                          <span className="text-amber-400">{row.pro}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-sm">
                        {typeof row.enterprise === 'boolean' ? (
                          row.enterprise ? (
                            <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                          ) : (
                            <X className="w-4 h-4 text-slate-700 mx-auto" />
                          )
                        ) : (
                          <span className="text-violet-400">{row.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Module List */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-slate-100 text-center mb-8">
            AI诊断模块说明
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(MODULE_TO_FEATURE).map(([key, name]) => {
              const requiresPro = key === 'product' || key === 'customer' || key === 'contract' || key === 'report'
              return (
                <div
                  key={key}
                  className={cn(
                    'p-4 rounded-lg border text-center',
                    requiresPro
                      ? 'bg-amber-500/5 border-amber-500/20'
                      : 'bg-slate-900 border-slate-800'
                  )}
                >
                  <div className="text-sm font-medium text-slate-200">{name}</div>
                  {requiresPro && (
                    <Badge className="mt-2 bg-amber-500/20 text-amber-400 border-0 text-xs">
                      专业版
                    </Badge>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 mb-16">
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
    </div>
  )
}
