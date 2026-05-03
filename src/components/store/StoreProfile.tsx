import { Edit3, MapPin, Maximize, Banknote, Users, Footprints, PackageSearch, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useStoreStore } from '@/stores/useStoreStore'
import {
  getBusinessTypeItem,
  getStoreTypeItem,
  getOperationModeItem,
} from '@/app/storeConstants'
import { cn } from '@/lib/utils'

interface StoreProfileProps {
  onEdit?: () => void
}

export default function StoreProfile({ onEdit }: StoreProfileProps) {
  const store = useStoreStore((s) => s.currentStore)

  if (!store) {
    return (
      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="py-8 text-center">
          <p className="text-sm text-slate-500">暂无店铺信息</p>
        </CardContent>
      </Card>
    )
  }

  const btItem = getBusinessTypeItem(store.businessType)
  const stItem = getStoreTypeItem(store.storeType)
  const omItem = getOperationModeItem(store.operationMode)

  const BtIcon = btItem?.icon
  const StIcon = stItem?.icon
  const OmIcon = omItem?.icon

  const stats = [
    {
      label: '员工人数',
      value: store.staffCount ? `${store.staffCount} 人` : '-',
      icon: Users,
      color: 'text-sky-400 bg-sky-500/10',
    },
    {
      label: '日均客流',
      value: store.dailyFlow ? `${store.dailyFlow} 人` : '-',
      icon: Footprints,
      color: 'text-emerald-400 bg-emerald-500/10',
    },
    {
      label: 'SKU数量',
      value: store.skuCount ? `${store.skuCount} 个` : '-',
      icon: PackageSearch,
      color: 'text-violet-400 bg-violet-500/10',
    },
    {
      label: '经营面积',
      value: store.area ? `${store.area} ㎡` : '-',
      icon: Maximize,
      color: 'text-amber-400 bg-amber-500/10',
    },
  ]

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <CardTitle className="text-lg text-slate-100">{store.name}</CardTitle>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <MapPin className="w-3 h-3 text-slate-500" />
              <CardDescription className="text-xs">
                {store.address || '暂无地址'}
              </CardDescription>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onEdit}
            className="text-slate-400 hover:text-amber-400 hover:bg-amber-500/10"
          >
            <Edit3 className="w-4 h-4" />
          </Button>
        </div>

        {/* Type Badges */}
        <div className="flex flex-wrap gap-2 mt-3">
          {btItem && BtIcon && (
            <Badge
              variant="outline"
              className="bg-amber-500/10 text-amber-400 border-amber-500/20 gap-1"
            >
              <BtIcon className="w-3 h-3" />
              {btItem.label}
            </Badge>
          )}
          {stItem && StIcon && (
            <Badge
              variant="outline"
              className="bg-sky-500/10 text-sky-400 border-sky-500/20 gap-1"
            >
              <StIcon className="w-3 h-3" />
              {stItem.label}
            </Badge>
          )}
          {omItem && OmIcon && (
            <Badge
              variant="outline"
              className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 gap-1"
            >
              <OmIcon className="w-3 h-3" />
              {omItem.label}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-950/50 border border-slate-800"
            >
              <div className={cn('w-8 h-8 rounded-md flex items-center justify-center', stat.color)}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-500">{stat.label}</div>
                <div className="text-sm font-medium text-slate-200">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Financial info */}
        <div className="flex items-center gap-4 p-3 rounded-lg bg-slate-950/50 border border-slate-800">
          <div className="flex items-center gap-2">
            <Banknote className="w-4 h-4 text-rose-400" />
            <span className="text-xs text-slate-500">月租金</span>
            <span className="text-sm font-medium text-slate-200">
              {store.monthlyRent ? `¥${store.monthlyRent.toLocaleString()}` : '-'}
            </span>
          </div>
          <div className="w-px h-4 bg-slate-800" />
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span className="text-xs text-slate-500">创建时间</span>
            <span className="text-sm text-slate-400">
              {store.createdAt
                ? new Date(store.createdAt).toLocaleDateString('zh-CN')
                : '-'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
