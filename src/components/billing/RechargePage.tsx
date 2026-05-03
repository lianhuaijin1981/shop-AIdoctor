import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Coins,
  Wallet,
  CreditCard,
  Gift,
  TrendingUp,
  Star,
  Check,
  ArrowLeft,
} from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { useCreditStore, RECHARGE_TIERS } from '../../stores/useCreditStore'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '../ui/dialog'
import { cn } from '../../lib/utils'

const colorMap: Record<string, { bg: string; border: string; text: string; badge: string; gradient: string }> = {
  slate: {
    bg: 'bg-slate-500/10',
    border: 'border-slate-500/20',
    text: 'text-slate-300',
    badge: 'bg-slate-700 text-slate-300',
    gradient: 'from-slate-500/5 to-slate-600/5',
  },
  sky: {
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/20',
    text: 'text-sky-400',
    badge: 'bg-sky-500/20 text-sky-400',
    gradient: 'from-sky-500/5 to-sky-600/5',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-400',
    gradient: 'from-amber-500/5 to-amber-600/5',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    text: 'text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-400',
    gradient: 'from-emerald-500/5 to-emerald-600/5',
  },
  violet: {
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    text: 'text-violet-400',
    badge: 'bg-violet-500/20 text-violet-400',
    gradient: 'from-violet-500/5 to-violet-600/5',
  },
  rose: {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    text: 'text-rose-400',
    badge: 'bg-rose-500/20 text-rose-400',
    gradient: 'from-rose-500/5 to-rose-600/5',
  },
}

export default function RechargePage() {
  const navigate = useNavigate()
  const { credits, recharge } = useCreditStore()
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [showPayDialog, setShowPayDialog] = useState(false)
  const [showMockDialog, setShowMockDialog] = useState(false)

  const handleSelectTier = (tierId: string) => {
    setSelectedTier(tierId)
  }

  const handlePay = (_payMethod: string) => {
    setShowPayDialog(true)
  }

  const handleMockRecharge = () => {
    if (!selectedTier) return
    recharge(selectedTier)
    setShowMockDialog(false)
    setSelectedTier(null)
  }

  return (
    <div className="min-h-full bg-slate-950 text-slate-100 p-4 md:p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-400" />
              充值积分
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">为您的AI诊断服务充值积分</p>
          </div>
        </div>

        {/* Balance Card */}
        <Card className="border-slate-800 bg-slate-900/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">当前余额</div>
                  <div className="text-2xl font-bold text-amber-400 flex items-center gap-1.5">
                    <Coins className="w-5 h-5" />
                    {credits} 积分
                  </div>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-sm text-slate-500">可进行分析</div>
                <div className="text-lg font-semibold text-slate-300">
                  {Math.floor(credits / 10)} 次
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RECHARGE_TIERS.map((tier) => {
            const colors = colorMap[tier.color] || colorMap.slate
            const isSelected = selectedTier === tier.id
            const total = tier.credits + tier.bonus

            return (
              <Card
                key={tier.id}
                onClick={() => handleSelectTier(tier.id)}
                className={cn(
                  'border cursor-pointer transition-all hover:scale-[1.02]',
                  isSelected
                    ? `border-${tier.color}-500/50 shadow-lg shadow-${tier.color}-500/10`
                    : 'border-slate-800 hover:border-slate-700',
                  'bg-slate-900/50'
                )}
              >
                <CardContent className="p-5 relative overflow-hidden">
                  {/* Background gradient */}
                  <div
                    className={cn(
                      'absolute inset-0 bg-gradient-to-br opacity-30 pointer-events-none',
                      colors.gradient
                    )}
                  />

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge className={cn(colors.badge)}>
                        {tier.label}
                      </Badge>
                      {tier.recommended && (
                        <Badge className="bg-amber-500/20 text-amber-400 flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          推荐
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-slate-100">¥{tier.amount}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Coins className="w-4 h-4 text-amber-400" />
                        <span className="text-slate-200 font-medium">{tier.credits} 积分</span>
                      </div>
                      {tier.bonus > 0 && (
                        <div className="flex items-center gap-2 text-sm">
                          <Gift className="w-4 h-4 text-rose-400" />
                          <span className="text-rose-400 font-medium">赠送 {tier.bonus} 积分</span>
                        </div>
                      )}
                    </div>

                    <div className={cn('pt-2 border-t border-slate-800', colors.text)}>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <TrendingUp className="w-4 h-4" />
                        共 {total} 积分
                      </div>
                    </div>

                    {isSelected && (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 pt-1">
                        <Check className="w-3.5 h-3.5" />
                        已选择
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Payment Buttons */}
        {selectedTier && (
          <Card className="border-slate-800 bg-slate-900/50">
            <CardContent className="p-5 space-y-4">
              <div className="text-sm font-medium text-slate-300">选择支付方式</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button
                  onClick={() => handlePay('wechat')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium h-11"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  微信支付
                </Button>
                <Button
                  onClick={() => handlePay('alipay')}
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium h-11"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  支付宝
                </Button>
                <Button
                  onClick={() => handlePay('card')}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-slate-100 font-medium h-11"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  银行卡
                </Button>
              </div>

              {/* Mock recharge for dev testing */}
              <div className="pt-2 border-t border-slate-800">
                <Button
                  variant="outline"
                  onClick={() => setShowMockDialog(true)}
                  className="w-full border-amber-500/30 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
                >
                  <Coins className="w-4 h-4 mr-2" />
                  演示模式：直接充值（开发测试用）
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recharge Info */}
        <Card className="border-slate-800 bg-slate-900/50">
          <CardContent className="p-5">
            <div className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-slate-500" />
              充值说明
            </div>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                1元 = 1积分
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                充值后立即到账
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                积分永久有效，无过期时间
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                支持微信、支付宝、银行卡支付
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                大额充值赠送更多积分，企业版赠送100%
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Payment Backend Dialog */}
      <Dialog open={showPayDialog} onOpenChange={setShowPayDialog}>
        <DialogContent className="bg-slate-900 border-slate-700 text-slate-100 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-slate-100 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-amber-400" />
              支付提示
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              支付功能需要后端服务器支持
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm text-slate-300 space-y-3">
            <p>当前为前端演示版本，尚未接入真实的支付SDK。</p>
            <p>实际部署后，将接入微信支付和支付宝SDK，完成完整的支付流程。</p>
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
              开发测试请使用下方"演示模式：直接充值"按钮
            </div>
          </div>
          <DialogFooter>
            <Button
              onClick={() => setShowPayDialog(false)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold"
            >
              我知道了
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mock Recharge Confirm Dialog */}
      <Dialog open={showMockDialog} onOpenChange={setShowMockDialog}>
        <DialogContent className="bg-slate-900 border-slate-700 text-slate-100 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-slate-100">确认充值</DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedTier && (() => {
                const tier = RECHARGE_TIERS.find((t) => t.id === selectedTier)
                if (!tier) return null
                const total = tier.credits + tier.bonus
                return (
                  <span>
                    演示模式：将为您直接添加 {total} 积分（{tier.label}套餐）
                  </span>
                )
              })()}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowMockDialog(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              取消
            </Button>
            <Button
              onClick={handleMockRecharge}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold"
            >
              确认充值
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
