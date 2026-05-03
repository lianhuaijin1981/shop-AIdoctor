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
  Coins,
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
import { CREDIT_COSTS, MODULE_TO_FEATURE } from '../../app/billingConstants'
import { useCreditStore } from '../../stores/useCreditStore'

interface PaymentRecord {
  id: string
  date: string
  amount: number
  description: string
  status: 'success' | 'pending' | 'failed'
}

const MOCK_PAYMENTS: PaymentRecord[] = [
  { id: 'INV-2024-001', date: '2024-01-15', amount: 100, description: '积分充值 — 推荐套餐', status: 'success' },
  { id: 'INV-2024-002', date: '2024-02-15', amount: 50, description: '积分充值 — 入门套餐', status: 'success' },
  { id: 'INV-2024-003', date: '2024-03-15', amount: 200, description: '积分充值 — 进阶套餐', status: 'success' },
]

export default function SubscriptionManager() {
  const navigate = useNavigate()
  const credits = useCreditStore((s) => s.credits)
  const totalEarned = useCreditStore((s) => s.totalEarned)
  const totalSpent = useCreditStore((s) => s.totalSpent)

  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)

  const usagePercent = totalEarned > 0 ? Math.min(100, (totalSpent / totalEarned) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-slate-100">积分管理</h2>
        <p className="text-sm text-slate-500 mt-0.5">管理您的积分余额和使用情况</p>
      </div>

      {/* Credit Balance Card */}
      <Card className="bg-slate-900 border-amber-500/30 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Coins className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-slate-100">
                    纯积分制
                  </span>
                  <Badge className="bg-amber-500/20 text-amber-400 border-0">
                    按需付费
                  </Badge>
                </div>
                <p className="text-sm text-slate-500 mt-0.5">
                  当前余额 <span className="text-amber-400 font-semibold">{credits}</span> 积分
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                className="bg-amber-500 text-slate-950 hover:bg-amber-400"
                onClick={() => navigate('/pricing')}
              >
                充值积分
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Credit Usage */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              积分使用统计
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-slate-100">
                {totalSpent}
                <span className="text-sm font-normal text-slate-500">
                  {' '}已消费
                </span>
              </span>
              {credits === 0 && (
                <Badge className="bg-rose-500/20 text-rose-400 border-0 text-xs">
                  余额不足
                </Badge>
              )}
            </div>
            <Progress
              value={usagePercent}
              className="h-2 bg-slate-800"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-slate-500">
                剩余 {credits} 积分
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                积分永久有效
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Credit Stats */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              积分明细
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">总获得积分</span>
              <span className="text-sm text-slate-100">{totalEarned}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">总消费积分</span>
              <span className="text-sm text-slate-100">{totalSpent}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">当前余额</span>
              <span className="text-sm text-amber-400 font-semibold">{credits}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">消费标准</span>
              <span className="text-sm text-slate-100">2~20积分/次</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Cost Reference */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <Store className="w-4 h-4" />
            AI诊断积分消费标准
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {CREDIT_COSTS.map((cost) => (
              <div
                key={cost.module}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm bg-slate-800/50 text-slate-300"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span className="flex-1">{cost.label}</span>
                <Badge className="bg-amber-500/20 text-amber-400 border-0 text-xs">
                  {cost.cost}积分
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <Receipt className="w-4 h-4" />
            充值记录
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

      {/* Recharge Prompt */}
      {credits < 50 && (
        <Card className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border-amber-500/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-amber-400 mb-1">
                  积分余额不足，充值继续享受AI服务
                </h3>
                <p className="text-sm text-slate-400">
                  无月费 · 无订阅 · 积分永久有效 · 充越多送越多
                </p>
              </div>
              <Button
                className="bg-amber-500 text-slate-950 hover:bg-amber-400 shrink-0"
                onClick={() => navigate('/pricing')}
              >
                立即充值
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
