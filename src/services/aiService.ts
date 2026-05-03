import type {
  LocationInput,
  LocationResult,
  HealthInput,
  HealthResult,
  ShelfInput,
  ShelfResult,
  ProductInput,
  ProductResult,
  CustomerInput,
  CustomerResult,
  ContractInput,
  ContractResult,
  ReportInput,
  ReportResult,
} from '../types'
import {
  mockLocationResult,
  mockHealthResult,
  mockShelfResult,
  mockProductResult,
  mockCustomerResult,
  mockContractResult,
  mockReportResult,
} from './mockData'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export type AIMode = 'mock' | 'real'

async function callGemini(_task: string, _input: unknown): Promise<unknown> {
  throw new Error('AI模式尚未配置API Key')
}

export const aiService = {
  mode: 'mock' as AIMode,
  apiKey: '',

  setMode(mode: AIMode) {
    this.mode = mode
  },

  setApiKey(key: string) {
    this.apiKey = key
  },

  get isConfigured() {
    return this.mode === 'real' && this.apiKey.length > 0
  },

  async analyzeLocation(input: LocationInput): Promise<LocationResult> {
    await delay(1500)
    if (this.mode === 'mock') {
      return { ...mockLocationResult, _input: input } as unknown as LocationResult
    }
    return (await callGemini('location', input)) as LocationResult
  },

  async diagnoseHealth(input: HealthInput): Promise<HealthResult> {
    await delay(2000)
    if (this.mode === 'mock') {
      return { ...mockHealthResult, _input: input } as unknown as HealthResult
    }
    return (await callGemini('health', input)) as HealthResult
  },

  async analyzeShelf(input: ShelfInput): Promise<ShelfResult> {
    await delay(1800)
    if (this.mode === 'mock') {
      return { ...mockShelfResult, _input: input } as unknown as ShelfResult
    }
    return (await callGemini('shelf', input)) as ShelfResult
  },

  async analyzeProduct(input: ProductInput): Promise<ProductResult> {
    await delay(2200)
    if (this.mode === 'mock') {
      return { ...mockProductResult, _input: input } as unknown as ProductResult
    }
    return (await callGemini('product', input)) as ProductResult
  },

  async analyzeCustomer(input: CustomerInput): Promise<CustomerResult> {
    await delay(1900)
    if (this.mode === 'mock') {
      return { ...mockCustomerResult, _input: input } as unknown as CustomerResult
    }
    return (await callGemini('customer', input)) as CustomerResult
  },

  async analyzeContract(input: ContractInput): Promise<ContractResult> {
    await delay(1700)
    if (this.mode === 'mock') {
      return { ...mockContractResult, _input: input } as unknown as ContractResult
    }
    return (await callGemini('contract', input)) as ContractResult
  },

  async generateReport(input: ReportInput): Promise<ReportResult> {
    await delay(2500)
    if (this.mode === 'mock') {
      return { ...mockReportResult, _input: input } as unknown as ReportResult
    }
    return (await callGemini('report', input)) as ReportResult
  },
}
