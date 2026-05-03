import { useState, useCallback } from 'react'

interface MockAnalysisOptions {
  delay?: number
  steps?: string[]
}

export function useMockAnalysis<T>(generator: () => T, options?: MockAnalysisOptions) {
  const { delay = 2000, steps = ['数据整理中...', 'AI模型分析中...', '生成诊断结果...'] } = options || {}
  const [result, setResult] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const run = useCallback(async () => {
    setLoading(true)
    setError(null)
    setResult(null)
    setCurrentStep(0)
    setProgress(0)

    const stepDuration = delay / steps.length

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i)
      setProgress(Math.round(((i + 1) / steps.length) * 100))
      await new Promise((r) => setTimeout(r, stepDuration))
    }

    try {
      const data = generator()
      setResult(data)
      setProgress(100)
    } catch (err) {
      setError(err instanceof Error ? err.message : '模拟分析失败')
    } finally {
      setLoading(false)
    }
  }, [delay, steps, generator])

  const reset = useCallback(() => {
    setResult(null)
    setLoading(false)
    setError(null)
    setCurrentStep(0)
    setProgress(0)
  }, [])

  return { result, loading, error, currentStep, progress, steps, run, reset }
}
