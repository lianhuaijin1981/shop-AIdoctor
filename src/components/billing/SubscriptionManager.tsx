import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  CreditCard,
  Calendar,
  Zap,
  AlertTriangle,
  ChevronRight,
  Receipt,
  TrendingUp,
  Store,
  Clock,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'
import {
  TIER_LABELS,
  TIER_PRICES,
  TIER_FEATURES,
  MODULE_TO_FEATURE,
} from '../../app/billingConstants'
import { useBillingStore } from '../../stores/useBillingStore'

interface PaymentRecord {
  id: string
  date: string
  amount: number
  description: string
  status: 'success' | 'pending' | 'failed'
}

const MOCK_PAYMENTS: PaymentRecord[] = [
  { id: 'INV-2024-001', date: '2024-01-15', amount: 99, description: '专业版月付', status: 'success' },
  { id: 'INV-2024-002', date: '2024-02-15', amount: 99, description: '专业版月付', status: 'success' },
  { id: 'INV-2024-003', date: '2024-03-15', amount: 99, description: '专业版月付', status: 'success' },
]

export default function SubscriptionManager() {
  const navigate = useNavigate()
  const tier = useBillingStore((s) => s.tier)
  const monthlyUsage = useBillingStore((s) => s.monthlyUsage)
  const usageResetDate = useBillingStore((s) => s.usageResetDate)
  const upgrade = useBillingStore((s) => s.upgrade)

  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)

  const limit = tier === 'free' ? 3 : tier === 'pro' ? 999 : 9999
  const usagePercent = tier === 'free'
    ? Math.min(100, (monthlyUsage / limit) * 100)
    : Math.min(100, (monthlyUsage / 50) * 100) // Show relative for paid tiers

  const nextBillingDate = '2024-04-15'
  const daysRemaining = Math.ceil(
    (new Date(nextBillingDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  )

  const handleCancel = () => {
    upgrade('free')
    setCancelDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-slate-100">订阅管理</h2>
        <p className="text-sm text-slate-500 mt-0.5">管理您的套餐订阅和使用情况</p>
      </div>

      {/* Current Plan Card */}
      <Card className={cn(
        'border overflow-hidden',
        tier === 'free' && 'bg-slate-900 border-slate-800',
        tier === 'pro' && 'bg-slate-900 border-amber-500/30',
        tier === 'enterprise' && 'bg-slate-900 border-violet-500/30',
      )}>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={cn(
                'w-12 h-12 rounded-lg flex items-center justify-center',
                tier === 'free' && 'bg-slate-800',
                tier === 'pro' && 'bg-amber-500/20',
                tier === 'enterprise' && 'bg-violet-500/20',
              )}>
                <Zap className={cn(
                  'w-6 h-6',
                  tier === 'free' && 'text-slate-400',
                  tier === 'pro' && 'text-amber-400',
                  tier === 'enterprise' && 'text-violet-400',
                )} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-slate-100">
                    {TIER_LABELS[tier]}
                  </span>
                  <Badge className={cn(
                    'border-0',
                    tier === 'free' && 'bg-slate-700 text-slate-300',
                    tier === 'pro' && 'bg-amber-500/20 text-amber-400',
                    tier === 'enterprise' && 'bg-violet-500/20 text-violet-400',
                  )}>
                    {tier === 'free' ? '当前' : '订阅中'}
                  </Badge>
                </div>
                <p className="text-sm text-slate-500 mt-0.5">
                  {tier === 'free' ? '免费使用基础功能' : `¥${TIER_PRICES[tier]}/月`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {tier !== 'enterprise' && (
                <Button
                  className="bg-amber-500 text-slate-950 hover:bg-amber-400"
                  onClick={() => navigate('/pricing')}
                >
                  {tier === 'free' ? '升级套餐' : '升级企业版'}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
              {tier !== 'free' && (
                <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-slate-700 text-slate-400 hover:text-slate-200">
                      取消订阅
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-slate-900 border-slate-800">
                    <DialogHeader>
                      <DialogTitle className="text-slate-100 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-400" />
                        确认取消订阅？
                      </DialogTitle>
                      <DialogDescription className="text-slate-400">
                        取消后，您仍可在当前计费周期结束前使用全部功能。到期后将自动降级为免费版。
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setCancelDialogOpen(false)}
                        className="border-slate-700 text-slate-300"
                      >
                        继续使用
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={handleCancel}
                        className="bg-rose-600 hover:bg-rose-500"
                      >
                        确认取消
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* AI Usage */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              本月AI分析使用
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-slate-100">
                {monthlyUsage}
                <span className="text-sm font-normal text-slate-500">
                  {' '}/ {tier === 'free' ? '3' : '无限'} 次
                </span>
              </span>
              {tier === 'free' && monthlyUsage >= 3 && (
                <Badge className="bg-rose-500/20 text-rose-400 border-0 text-xs">
                  已用完
                </Badge>
              )}
            </div>
            <Progress
              value={usagePercent}
              className="h-2 bg-slate-800"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-slate-500">
                {tier === 'free'
                  ? `剩余 ${Math.max(0, 3 - monthlyUsage)} 次`
                  : '无限次使用'}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {usageResetDate} 重置
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Billing Info */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              计费信息
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">下次扣费日期</span>
              <span className="text-sm text-slate-100">{nextBillingDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">剩余天数</span>
              <span className="text-sm text-slate-100">{daysRemaining} 天</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">扣费金额</span>
              <span className="text-sm text-slate-100">
                ¥{TIER_PRICES[tier]}
                {tier !== 'free' && <span className="text-slate-500">/月</span>}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">支付方式</span>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-100">**** 4242</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enabled Features */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <Store className="w-4 h-4" />
            已解锁功能模块
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {TIER_FEATURES[tier]?.map((featureKey) => (
              <div
                key={featureKey}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-md text-sm',
                  tier === 'free' && 'bg-slate-800/50 text-slate-300',
                  tier === 'pro' && 'bg-amber-500/10 text-amber-300',
                  tier === 'enterprise' && 'bg-violet-500/10 text-violet-300',
                )}
              >
                <Zap className="w-3.5 h-3.5" />
                {MODULE_TO_FEATURE[featureKey] || featureKey}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      {tier !== 'free' && (
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Receipt className="w-4 h-4" />
              支付记录
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-500">账单号</TableHead>
                  <TableHead className="text-slate-500">日期</TableHead>
                  <TableHead className="text-slate-500">内容</TableHead>
                  <TableHead className="text-slate-500">金额</TableHead>
                  <TableHead className="text-slate-500">状态</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_PAYMENTS.map((payment) => (
                  <TableRow key={payment.id} className="border-slate-800 hover:bg-slate-800/50">
                    <TableCell className="text-sm text-slate-300 font-mono">{payment.id}</TableCell>
                    <TableCell className="text-sm text-slate-400">{payment.date}</TableCell>
                    <TableCell className="text-sm text-slate-300">{payment.description}</TableCell>
                    <TableCell className="text-sm text-slate-100">¥{payment.amount}</TableCell>
                    <TableCell>
                      <Badge className={cn(
                        'border-0 text-xs',
                        payment.status === 'success' && 'bg-emerald-500/20 text-emerald-400',
                        payment.status === 'pending' && 'bg-amber-500/20 text-amber-400',
                        payment.status === 'failed' && 'bg-rose-500/20 text-rose-400',
                      )}>
                        {payment.status === 'success' ? '成功' : payment.status === 'pending' ? '处理中' : '失败'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Upgrade Prompt for Free Users */}
      {tier === 'free' && (
        <Card className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border-amber-500/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-amber-400 mb-1">
                  升级到专业版，解锁全部AI能力
                </h3>
                <p className="text-sm text-slate-400">
                  无限次AI分析 · 8个诊断模块 · PDF报告导出 · 优先响应
                </p>
              </div>
              <Button
                className="bg-amber-500 text-slate-950 hover:bg-amber-400 shrink-0"
                onClick={() => navigate('/pricing')}
              >
                立即升级
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
