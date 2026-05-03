import { useState } from 'react'
import { Coins } from 'lucide-react'
import { useCreditStore } from '../stores/useCreditStore'
import { cn } from '../lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog'
import { Button } from './ui/button'
import { useNavigate } from 'react-router'

export default function CreditBadge() {
  const credits = useCreditStore((s) => s.credits)
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)

  const isLow = credits < 10
  const isMedium = credits < 20

  const handleClick = () => {
    setShowModal(true)
  }

  const handleRecharge = () => {
    setShowModal(false)
    navigate('/recharge')
  }

  return (
    <>
      <button
        onClick={handleClick}
        className={cn(
          'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors border',
          isLow
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20'
            : isMedium
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
        )}
      >
        <Coins className="w-3.5 h-3.5" />
        <span>{credits}</span>
      </button>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-slate-900 border-slate-700 text-slate-100 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-slate-100 flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-400" />
              积分余额
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              查看您的积分使用情况和充值选项
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-sm text-slate-400">当前余额</span>
              <span className={cn('text-lg font-bold', isLow ? 'text-rose-400' : 'text-amber-400')}>
                {credits} 积分
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <div className="text-xs text-slate-500 mb-1">可诊断次数</div>
                <div className="text-sm font-semibold text-slate-200">{Math.floor(credits / 10)} 次</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <div className="text-xs text-slate-500 mb-1">可生成报告</div>
                <div className="text-sm font-semibold text-slate-200">{Math.floor(credits / 20)} 次</div>
              </div>
            </div>

            {isLow && (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-sm text-rose-400">
                积分不足，请及时充值以继续使用AI诊断服务
              </div>
            )}
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowModal(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              关闭
            </Button>
            <Button
              onClick={handleRecharge}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold"
            >
              去充值
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
