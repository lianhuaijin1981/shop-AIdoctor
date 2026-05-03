import React from 'react'
import { useState } from 'react'
import {
  ArrowLeft,
  Filter,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Coins,
} from 'lucide-react'
import { useNavigate } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'
import { useCreditStore } from '../../stores/useCreditStore'
import { cn } from '../../lib/utils'

export default function CreditHistoryPage() {
  const navigate = useNavigate()
  const history = useCreditStore((s) => s.history)
  const [filter, setFilter] = useState<'all' | 'earn' | 'spend' | 'recharge'>('all')

  const filtered = filter === 'all' ? history : history.filter((h) => h.type === filter)
  const displayList = filtered.slice(0, 50)

  const typeConfig: Record<string, { label: string; icon: React.ElementType; color: string; bg: string }> = {
    earn: {
      label: '获得',
      icon: TrendingUp,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
    spend: {
      label: '消费',
      icon: TrendingDown,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
    },
    recharge: {
      label: '充值',
      icon: CreditCard,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
  }

  const filters: { key: typeof filter; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'earn', label: '获得' },
    { key: 'spend', label: '消费' },
    { key: 'recharge', label: '充值' },
  ]

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="min-h-full bg-slate-950 text-slate-100 p-4 md:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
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
              积分流水
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">查看您的积分变动记录</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="累计获得"
            value={useCreditStore((s) => s.totalEarned)}
            icon={TrendingUp}
            color="text-emerald-400"
            bg="bg-emerald-500/10"
          />
          <StatCard
            label="累计消费"
            value={useCreditStore((s) => s.totalSpent)}
            icon={TrendingDown}
            color="text-rose-400"
            bg="bg-rose-500/10"
          />
          <StatCard
            label="当前余额"
            value={useCreditStore((s) => s.credits)}
            icon={Coins}
            color="text-amber-400"
            bg="bg-amber-500/10"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-slate-500" />
          {filters.map((f) => (
            <Button
              key={f.key}
              variant="outline"
              size="sm"
              onClick={() => setFilter(f.key)}
              className={cn(
                'border-slate-700 text-xs h-8',
                filter === f.key
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              )}
            >
              {f.label}
            </Button>
          ))}
          <span className="text-xs text-slate-500 ml-auto">
            共 {displayList.length} 条记录
          </span>
        </div>

        {/* Table */}
        <Card className="border-slate-800 bg-slate-900/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">
              交易记录
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-400">时间</TableHead>
                  <TableHead className="text-slate-400">类型</TableHead>
                  <TableHead className="text-slate-400">变动</TableHead>
                  <TableHead className="text-slate-400">原因</TableHead>
                  <TableHead className="text-slate-400 text-right">余额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayList.length === 0 ? (
                  <TableRow className="border-slate-800">
                    <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                      暂无记录
                    </TableCell>
                  </TableRow>
                ) : (
                  displayList.map((item) => {
                    const config = typeConfig[item.type]
                    const Icon = config.icon
                    return (
                      <TableRow key={item.id} className="border-slate-800 hover:bg-slate-800/50">
                        <TableCell className="text-slate-300 text-sm">
                          {formatDate(item.timestamp)}
                        </TableCell>
                        <TableCell>
                          <Badge className={cn('text-xs', config.bg, config.color)}>
                            {React.createElement(Icon, { className: 'w-3 h-3 mr-1' })}
                            {config.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span
                            className={cn(
                              'text-sm font-medium',
                              item.type === 'spend' ? 'text-rose-400' : 'text-emerald-400'
                            )}
                          >
                            {item.type === 'spend' ? '-' : '+'}{item.amount}
                          </span>
                        </TableCell>
                        <TableCell className="text-slate-300 text-sm max-w-[200px] truncate">
                          {item.reason}
                          {item.module && (
                            <span className="text-slate-500 ml-1">({item.module})</span>
                          )}
                        </TableCell>
                        <TableCell className="text-slate-300 text-sm text-right font-medium">
                          {item.balance}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
  bg,
}: {
  label: string
  value: number
  icon: React.ElementType
  color: string
  bg: string
}) {
  return (
    <Card className="border-slate-800 bg-slate-900/50">
      <CardContent className="p-4 flex items-center gap-3">
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', bg)}>
          {React.createElement(Icon, { className: cn('w-5 h-5', color) })}
        </div>
        <div>
          <div className="text-xs text-slate-500">{label}</div>
          <div className={cn('text-lg font-bold', color)}>{value}</div>
        </div>
      </CardContent>
    </Card>
  )
}
