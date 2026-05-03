import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { Button } from './ui/button'
import { usePWA } from '../hooks/usePWA'

export default function PWAInstallPrompt() {
  const { canInstall, install } = usePWA()
  const [dismissed, setDismissed] = useState(false)

  // Check localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('pwa-prompt-dismissed')
    if (stored === '1') setDismissed(true)
  }, [])

  const handleDismiss = () => {
    setDismissed(true)
    localStorage.setItem('pwa-prompt-dismissed', '1')
  }

  if (!canInstall || dismissed) return null

  return (
    <AnimatePresence>
      {canInstall && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[60] bg-slate-900/95 backdrop-blur-md border-t border-slate-800 safe-bottom p-4 shadow-2xl"
        >
          <div className="flex items-center gap-3 max-w-md mx-auto">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
              <Download className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-100">
                将 AI店铺诊断 添加到主屏幕
              </p>
              <p className="text-xs text-slate-400">
                随时随地诊断店铺，离线也能查看
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                size="sm"
                onClick={install}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-xs px-3 h-8"
              >
                立即安装
              </Button>
              <button
                onClick={handleDismiss}
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
