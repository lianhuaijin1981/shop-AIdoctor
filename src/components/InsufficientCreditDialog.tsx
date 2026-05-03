import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Coins,
  TrendingDown,
  Wallet,
  X,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog'
import { Button } from './ui/button'
import { useCreditStore } from '../stores/useCreditStore'

interface InsufficientCreditDialogProps {
  open: boolean
  onClose: () => void
  requiredAmount: number
}

export function InsufficientCreditDialog({
  open,
  onClose,
  requiredAmount,
}: InsufficientCreditDialogProps) {
  const navigate = useNavigate()
  const credits = useCreditStore((s) => s.credits)

  const handleRecharge = () => {
    onClose()
    navigate('/recharge')
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-slate-700 text-slate-100 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-slate-100 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-rose-400" />
            </div>
            积分不足
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            您的积分余额不足以完成本次操作
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Wallet className="w-4 h-4" />
              当前余额
            </div>
            <div className="flex items-center gap-1.5 text-lg font-bold text-amber-400">
              <Coins className="w-4 h-4" />
              {credits}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-rose-500/5 border border-rose-500/10">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <TrendingDown className="w-4 h-4 text-rose-400" />
              本次需要
            </div>
            <div className="flex items-center gap-1.5 text-lg font-bold text-rose-400">
              <Coins className="w-4 h-4" />
              {requiredAmount}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/10 text-sm text-amber-300">
            充值后可立即使用AI诊断服务，新用户注册即送100积分
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            <X className="w-4 h-4 mr-1.5" />
            暂不使用
          </Button>
          <Button
            onClick={handleRecharge}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold"
          >
            <Wallet className="w-4 h-4 mr-1.5" />
            去充值
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Hook to easily trigger insufficient credit dialog from anywhere */
export function useInsufficientCredit() {
  const [open, setOpen] = useState(false)
  const [requiredAmount, setRequiredAmount] = useState(10)

  const show = (amount: number) => {
    setRequiredAmount(amount)
    setOpen(true)
  }

  const close = () => setOpen(false)

  const DialogComponent = (
    <InsufficientCreditDialog
      open={open}
      onClose={close}
      requiredAmount={requiredAmount}
    />
  )

  return { show, close, DialogComponent }
}
