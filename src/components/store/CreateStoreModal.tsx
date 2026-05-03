import { useState, useCallback } from 'react'
import { Store, ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import StoreClassify from './StoreClassify'
import { useStoreStore } from '@/stores/useStoreStore'
import {
  getBusinessTypeLabel,
  getStoreTypeLabel,
  getOperationModeLabel,
} from '@/app/storeConstants'
import type { StoreClassification } from './StoreClassify'
import { cn } from '@/lib/utils'

interface CreateStoreModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface StoreFormData {
  name: string
  address: string
  area: string
  monthlyRent: string
  classification: StoreClassification
  staffCount: string
  dailyFlow: string
  skuCount: string
}

const defaultForm: StoreFormData = {
  name: '',
  address: '',
  area: '',
  monthlyRent: '',
  classification: {
    businessType: '',
    storeType: '',
    operationMode: '',
  },
  staffCount: '',
  dailyFlow: '',
  skuCount: '',
}

const steps = [
  { id: 1, label: '基本信息' },
  { id: 2, label: '店铺分类' },
  { id: 3, label: '经营信息' },
  { id: 4, label: '确认' },
]

export default function CreateStoreModal({ open, onOpenChange }: CreateStoreModalProps) {
  const createStore = useStoreStore((s) => s.createStore)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<StoreFormData>({ ...defaultForm })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const updateForm = useCallback((partial: Partial<StoreFormData>) => {
    setForm((prev) => ({ ...prev, ...partial }))
  }, [])

  const updateClassification = useCallback(
    (classification: StoreClassification) => {
      setForm((prev) => ({ ...prev, classification }))
    },
    []
  )

  const validateStep = (s: number): boolean => {
    const newErrors: Record<string, string> = {}
    if (s === 1) {
      if (!form.name.trim()) newErrors.name = '请输入店铺名称'
    }
    if (s === 2) {
      if (!form.classification.businessType) newErrors.businessType = '请选择商圈类型'
      if (!form.classification.storeType) newErrors.storeType = '请选择店铺业态'
      if (!form.classification.operationMode) newErrors.operationMode = '请选择经营模式'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(step) && step < 4) {
      setStep((s) => s + 1)
    }
  }

  const prevStep = () => {
    if (step > 1) setStep((s) => s - 1)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      await createStore({
        name: form.name.trim(),
        address: form.address.trim(),
        area: Number(form.area) || 0,
        monthlyRent: Number(form.monthlyRent) || 0,
        businessType: form.classification.businessType,
        storeType: form.classification.storeType,
        operationMode: form.classification.operationMode,
        staffCount: Number(form.staffCount) || 0,
        dailyFlow: Number(form.dailyFlow) || 0,
        skuCount: Number(form.skuCount) || 0,
      })
      // Reset and close
      setForm({ ...defaultForm })
      setStep(1)
      setErrors({})
      onOpenChange(false)
    } catch {
      // error handled in store
    } finally {
      setSubmitting(false)
    }
  }

  const resetAndClose = () => {
    setForm({ ...defaultForm })
    setStep(1)
    setErrors({})
    onOpenChange(false)
  }

  const step1Complete = form.name.trim().length > 0
  const step2Complete =
    form.classification.businessType !== '' &&
    form.classification.storeType !== '' &&
    form.classification.operationMode !== ''
  const step3Complete = true // optional fields

  const stepCompletion = [step1Complete, step2Complete, step3Complete, true]

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogContent className="sm:max-w-xl bg-slate-900 border-slate-700 text-slate-100 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-100">
            <Store className="w-5 h-5 text-amber-400" />
            新建店铺
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            完善店铺信息，AI诊断系统将根据分类为您推荐优化方案
          </DialogDescription>
        </DialogHeader>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 py-2">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    // Allow jumping back to completed steps
                    if (s.id < step || stepCompletion[s.id - 1]) {
                      setStep(s.id)
                    }
                  }}
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all',
                    step === s.id
                      ? 'bg-amber-500 text-slate-950'
                      : stepCompletion[i]
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50 cursor-pointer'
                        : 'bg-slate-800 text-slate-500 border border-slate-700'
                  )}
                >
                  {stepCompletion[i] && step !== s.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    s.id
                  )}
                </button>
                <span
                  className={cn(
                    'text-[10px]',
                    step === s.id ? 'text-amber-400' : 'text-slate-500'
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    'w-8 h-px mb-4',
                    stepCompletion[i] ? 'bg-amber-500/40' : 'bg-slate-700'
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="py-2">
          {/* Step 1: 基本信息 */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="store-name" className="text-slate-300">
                  店铺名称 <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="store-name"
                  value={form.name}
                  onChange={(e) => updateForm({ name: e.target.value })}
                  placeholder="例如：阳光便利店"
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                />
                {errors.name && (
                  <p className="text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="store-address" className="text-slate-300">
                  店铺地址
                </Label>
                <Input
                  id="store-address"
                  value={form.address}
                  onChange={(e) => updateForm({ address: e.target.value })}
                  placeholder="例如：上海市浦东新区张江路188号"
                  className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="store-area" className="text-slate-300">
                    经营面积 (㎡)
                  </Label>
                  <Input
                    id="store-area"
                    type="number"
                    value={form.area}
                    onChange={(e) => updateForm({ area: e.target.value })}
                    placeholder="例如：50"
                    min={0}
                    className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="store-rent" className="text-slate-300">
                    月租金 (¥)
                  </Label>
                  <Input
                    id="store-rent"
                    type="number"
                    value={form.monthlyRent}
                    onChange={(e) => updateForm({ monthlyRent: e.target.value })}
                    placeholder="例如：8000"
                    min={0}
                    className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: 店铺分类 */}
          {step === 2 && (
            <div>
              {(errors.businessType || errors.storeType || errors.operationMode) && (
                <p className="text-xs text-red-400 mb-3">
                  请完成所有三项分类选择
                </p>
              )}
              <StoreClassify
                value={form.classification}
                onChange={updateClassification}
              />
            </div>
          )}

          {/* Step 3: 经营信息 */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="staff-count" className="text-slate-300">
                    员工人数
                  </Label>
                  <Input
                    id="staff-count"
                    type="number"
                    value={form.staffCount}
                    onChange={(e) => updateForm({ staffCount: e.target.value })}
                    placeholder="3"
                    min={0}
                    className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="daily-flow" className="text-slate-300">
                    日均客流
                  </Label>
                  <Input
                    id="daily-flow"
                    type="number"
                    value={form.dailyFlow}
                    onChange={(e) => updateForm({ dailyFlow: e.target.value })}
                    placeholder="200"
                    min={0}
                    className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sku-count" className="text-slate-300">
                    SKU数量
                  </Label>
                  <Input
                    id="sku-count"
                    type="number"
                    value={form.skuCount}
                    onChange={(e) => updateForm({ skuCount: e.target.value })}
                    placeholder="1200"
                    min={0}
                    className="bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:border-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: 确认 */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">店铺名称</span>
                  <span className="text-sm text-slate-200 font-medium">
                    {form.name || '-'}
                  </span>
                </div>
                <div className="h-px bg-slate-800" />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">店铺地址</span>
                  <span className="text-sm text-slate-200 text-right max-w-[60%]">
                    {form.address || '-'}
                  </span>
                </div>
                <div className="h-px bg-slate-800" />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">经营面积</span>
                  <span className="text-sm text-slate-200">
                    {form.area ? `${form.area} ㎡` : '-'}
                  </span>
                </div>
                <div className="h-px bg-slate-800" />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">月租金</span>
                  <span className="text-sm text-slate-200">
                    {form.monthlyRent ? `¥${form.monthlyRent}` : '-'}
                  </span>
                </div>
                <div className="h-px bg-slate-800" />
                <div>
                  <span className="text-xs text-slate-500 block mb-2">店铺分类</span>
                  <div className="flex flex-wrap gap-2">
                    {form.classification.businessType && (
                      <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/20">
                        {getBusinessTypeLabel(form.classification.businessType)}
                      </Badge>
                    )}
                    {form.classification.storeType && (
                      <Badge className="bg-sky-500/10 text-sky-400 border-sky-500/20">
                        {getStoreTypeLabel(form.classification.storeType)}
                      </Badge>
                    )}
                    {form.classification.operationMode && (
                      <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                        {getOperationModeLabel(form.classification.operationMode)}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="h-px bg-slate-800" />
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="text-xs text-slate-500 block">员工人数</span>
                    <span className="text-sm text-slate-200">
                      {form.staffCount || '-'} 人
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">日均客流</span>
                    <span className="text-sm text-slate-200">
                      {form.dailyFlow || '-'} 人
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">SKU数量</span>
                    <span className="text-sm text-slate-200">
                      {form.skuCount || '-'} 个
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <Button
            variant="ghost"
            size="sm"
            onClick={prevStep}
            disabled={step === 1}
            className="text-slate-400 hover:text-slate-100 hover:bg-slate-800 disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
            上一步
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={resetAndClose}
              className="text-slate-400 hover:text-slate-100 hover:bg-slate-800"
            >
              取消
            </Button>
            {step < 4 ? (
              <Button
                size="sm"
                onClick={nextStep}
                className="bg-amber-500 text-slate-950 hover:bg-amber-400"
              >
                下一步
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={submitting}
                className="bg-amber-500 text-slate-950 hover:bg-amber-400"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Store className="w-4 h-4" />
                )}
                创建店铺
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
