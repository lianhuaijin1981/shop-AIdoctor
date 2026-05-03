import { useMemo } from 'react'
import { Lock, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import { useBillingStore } from '../../stores/useBillingStore'
import { MODULE_TO_FEATURE } from '../../app/billingConstants'

interface FeatureGateProps {
  feature: string
  children: React.ReactNode
  fallback?: React.ReactNode
  className?: string
}

export default function FeatureGate({
  feature,
  children,
  fallback,
  className,
}: FeatureGateProps) {
  const canUseFeature = useBillingStore((s) => s.canUseFeature)
  const hasAccess = useMemo(() => canUseFeature(feature), [canUseFeature, feature])
  const featureName = MODULE_TO_FEATURE[feature] || feature

  // User has access - render children normally
  if (hasAccess) {
    return <div className={className}>{children}</div>
  }

  // User doesn't have access
  return (
    <div className={cn('relative', className)}>
      {/* Blurred content behind */}
      <div className="relative">
        <div className="pointer-events-none select-none blur-sm opacity-30">
          {children}
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="bg-slate-950/90 border border-slate-800 rounded-lg p-6 shadow-xl max-w-sm w-full mx-4">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mb-3">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <h4 className="text-sm font-medium text-slate-200 mb-1">
                {featureName}需专业版
              </h4>
              <p className="text-xs text-slate-500 mb-4">
                升级后可使用{featureName}及全部高级功能
              </p>
              <FeatureGateUpgradeButton />
            </div>
          </div>
        </div>
      </div>
      {/* Custom fallback if provided */}
      {fallback && <div className="mt-4">{fallback}</div>}
    </div>
  )
}

function FeatureGateUpgradeButton() {
  const navigate = useNavigate()
  return (
    <Button
      size="sm"
      className="bg-amber-500 text-slate-950 hover:bg-amber-400 text-xs"
      onClick={() => navigate('/pricing')}
    >
      <Sparkles className="w-3.5 h-3.5 mr-1" />
      立即升级
    </Button>
  )
}

// Hook version for programmatic feature checking
export function useFeatureAccess(feature: string): {
  hasAccess: boolean
  isLocked: boolean
  requiredTier: string
} {
  const canUseFeature = useBillingStore((s) => s.canUseFeature)

  return useMemo(() => {
    const hasAccess = canUseFeature(feature)
    return {
      hasAccess,
      isLocked: !hasAccess,
      requiredTier: hasAccess ? 'current' : 'pro',
    }
  }, [canUseFeature, feature])
}

// Inline overlay component for embedding within existing UIs
interface FeatureOverlayProps {
  feature: string
  className?: string
}

export function FeatureOverlay({ feature, className }: FeatureOverlayProps) {
  const navigate = useNavigate()
  const featureName = MODULE_TO_FEATURE[feature] || feature

  return (
    <div className={cn(
      'flex flex-col items-center justify-center p-6 rounded-lg bg-slate-950/95 border border-amber-500/20',
      className
    )}>
      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mb-3">
        <Lock className="w-5 h-5 text-amber-400" />
      </div>
      <p className="text-sm font-medium text-slate-200 mb-1">
        {featureName}功能已锁定
      </p>
      <p className="text-xs text-slate-500 mb-4">
        此功能需要专业版订阅
      </p>
      <Button
        size="sm"
        className="bg-amber-500 text-slate-950 hover:bg-amber-400 text-xs"
        onClick={() => navigate('/pricing')}
      >
        <Sparkles className="w-3.5 h-3.5 mr-1" />
        升级解锁
      </Button>
    </div>
  )
}
