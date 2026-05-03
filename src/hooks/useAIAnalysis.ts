import { useState, useCallback } from 'react'
import { aiService } from '../services/aiService'
import type {
  LocationInput,
  HealthInput,
  ShelfInput,
  ProductInput,
  CustomerInput,
  ContractInput,
  ReportInput,
  LocationResult,
  HealthResult,
  ShelfResult,
  ProductResult,
  CustomerResult,
  ContractResult,
  ReportResult,
} from '../types'

interface AnalysisState<T> {
  result: T | null
  loading: boolean
  error: string | null
}

export function useAIAnalysis() {
  const [states, setStates] = useState<Record<string, AnalysisState<unknown>>>({})

  const analyze = useCallback(
    async <T,>(
      key: string,
      fn: () => Promise<T>
    ): Promise<T | null> => {
      setStates((s) => ({ ...s, [key]: { result: null, loading: true, error: null } }))
      try {
        const result = await fn()
        setStates((s) => ({ ...s, [key]: { result, loading: false, error: null } }))
        return result
      } catch (err) {
        const msg = err instanceof Error ? err.message : '分析失败'
        setStates((s) => ({ ...s, [key]: { result: null, loading: false, error: msg } }))
        return null
      }
    },
    []
  )

  const analyzeLocation = (input: LocationInput) =>
    analyze<LocationResult>('location', () => aiService.analyzeLocation(input))
  const diagnoseHealth = (input: HealthInput) =>
    analyze<HealthResult>('health', () => aiService.diagnoseHealth(input))
  const analyzeShelf = (input: ShelfInput) =>
    analyze<ShelfResult>('shelf', () => aiService.analyzeShelf(input))
  const analyzeProduct = (input: ProductInput) =>
    analyze<ProductResult>('product', () => aiService.analyzeProduct(input))
  const analyzeCustomer = (input: CustomerInput) =>
    analyze<CustomerResult>('customer', () => aiService.analyzeCustomer(input))
  const analyzeContract = (input: ContractInput) =>
    analyze<ContractResult>('contract', () => aiService.analyzeContract(input))
  const generateReport = (input: ReportInput) =>
    analyze<ReportResult>('report', () => aiService.generateReport(input))

  return {
    states,
    analyzeLocation,
    diagnoseHealth,
    analyzeShelf,
    analyzeProduct,
    analyzeCustomer,
    analyzeContract,
    generateReport,
  }
}
