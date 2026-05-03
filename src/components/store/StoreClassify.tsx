import { cn } from '@/lib/utils'
import { BUSINESS_TYPES, STORE_TYPES, OPERATION_MODES } from '@/app/storeConstants'

export interface StoreClassification {
  businessType: string
  storeType: string
  operationMode: string
}

interface StoreClassifyProps {
  value: StoreClassification
  onChange: (value: StoreClassification) => void
}

export default function StoreClassify({ value, onChange }: StoreClassifyProps) {
  const { businessType, storeType, operationMode } = value

  const update = (partial: Partial<StoreClassification>) => {
    onChange({ ...value, ...partial })
  }

  return (
    <div className="space-y-6">
      {/* Dimension 1: 商圈类型 */}
      <div>
        <h4 className="text-sm font-medium text-slate-300 mb-3">
          商圈类型 <span className="text-red-400">*</span>
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {BUSINESS_TYPES.map((item) => {
            const Icon = item.icon
            const isSelected = businessType === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => update({ businessType: item.id })}
                className={cn(
                  'flex flex-col items-center gap-1.5 p-3 rounded-lg border text-center transition-all duration-200',
                  isSelected
                    ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-sm'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500 hover:text-slate-200 hover:bg-slate-800/50'
                )}
              >
                <Icon
                  className={cn(
                    'w-5 h-5',
                    isSelected ? 'text-amber-400' : 'text-slate-500'
                  )}
                />
                <span className="text-xs font-medium">{item.label}</span>
                <span
                  className={cn(
                    'text-[10px] leading-tight',
                    isSelected ? 'text-amber-400/70' : 'text-slate-600'
                  )}
                >
                  {item.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dimension 2: 店铺业态 */}
      <div>
        <h4 className="text-sm font-medium text-slate-300 mb-3">
          店铺业态 <span className="text-red-400">*</span>
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
          {STORE_TYPES.map((item) => {
            const Icon = item.icon
            const isSelected = storeType === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => update({ storeType: item.id })}
                className={cn(
                  'flex flex-col items-center gap-1.5 p-3 rounded-lg border text-center transition-all duration-200',
                  isSelected
                    ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-sm'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500 hover:text-slate-200 hover:bg-slate-800/50'
                )}
              >
                <Icon
                  className={cn(
                    'w-5 h-5',
                    isSelected ? 'text-amber-400' : 'text-slate-500'
                  )}
                />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dimension 3: 经营模式 */}
      <div>
        <h4 className="text-sm font-medium text-slate-300 mb-3">
          经营模式 <span className="text-red-400">*</span>
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
          {OPERATION_MODES.map((item) => {
            const Icon = item.icon
            const isSelected = operationMode === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => update({ operationMode: item.id })}
                className={cn(
                  'flex flex-col items-center gap-1.5 p-3 rounded-lg border text-center transition-all duration-200',
                  isSelected
                    ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-sm'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500 hover:text-slate-200 hover:bg-slate-800/50'
                )}
              >
                <Icon
                  className={cn(
                    'w-5 h-5',
                    isSelected ? 'text-amber-400' : 'text-slate-500'
                  )}
                />
                <span className="text-xs font-medium">{item.label}</span>
                <span
                  className={cn(
                    'text-[10px] leading-tight',
                    isSelected ? 'text-amber-400/70' : 'text-slate-600'
                  )}
                >
                  {item.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
