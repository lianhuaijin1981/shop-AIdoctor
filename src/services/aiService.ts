// ============================================
// Unified AI Service — Routes to configured model adapter
// ============================================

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
import type { ModelProvider, DiagnosisTask } from '../types/model'
import {
  mockLocationResult,
  mockHealthResult,
  mockShelfResult,
  mockProductResult,
  mockCustomerResult,
  mockContractResult,
  mockReportResult,
} from './mockData'
import { getAdapter } from './modelAdapters'
import { SYSTEM_PROMPTS } from './modelAdapters/base'
import { useModelStore } from '../stores/useModelStore'
import { useCreditStore } from '../stores/useCreditStore'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Build prompt for each diagnosis task */
function buildTaskPrompt(task: DiagnosisTask, input: unknown): string {
  const data = JSON.stringify(input, null, 2)

  const prompts: Record<DiagnosisTask, string> = {
    location: `请对以下选址信息进行专业评估，输出JSON格式结果：\n\n${data}`,
    health: `请对以下经营数据进行健康诊断，输出JSON格式结果：\n\n${data}`,
    shelf: `请分析以下货架信息（用户已上传货架照片），输出JSON格式结果：\n\n${data}`,
    product: `请对以下选品数据进行优化分析，输出JSON格式结果：\n\n${data}`,
    customer: `请对以下客群数据进行分析，输出JSON格式结果：\n\n${data}`,
    contract: `请分析以下合同信息（用户已上传合同文件），输出JSON格式结果：\n\n${data}`,
    report: `请根据以下各模块诊断结果生成综合报告，输出JSON格式结果：\n\n${data}`,
    chat: `${data}`,
  }

  return prompts[task]
}

/** Parse JSON from AI response (with fallback) */
function parseAIResponse<T>(raw: string, fallback: T): T {
  try {
    // Try to extract JSON from markdown code block
    const codeBlock = raw.match(/```json\s*([\s\S]*?)\s*```/)
    const jsonStr = codeBlock ? codeBlock[1] : raw
    const parsed = JSON.parse(jsonStr)
    return { ...fallback, ...parsed } as T
  } catch {
    // If parsing fails, return fallback with _raw field
    return { ...fallback, _raw: raw } as unknown as T
  }
}

/** Get current model configuration from store */
function getCurrentConfig() {
  const state = useModelStore.getState()
  return {
    provider: state.currentProvider,
    apiKey: state.getActiveConfig()?.apiKey || '',
    baseUrl: state.getActiveConfig()?.baseUrl,
  }
}

/** Unified AI call router */
async function callAI<T>(
  task: DiagnosisTask,
  input: unknown,
  fallback: T,
  images?: File[]
): Promise<T> {
  const { provider, apiKey, baseUrl } = getCurrentConfig()

  // Mock mode — return mock data directly
  if (provider === 'mock') {
    await delay(1500 + Math.random() * 2000)
    return { ...fallback, _input: input } as unknown as T
  }

  // Real AI mode
  if (!apiKey) {
    throw new Error(`未配置 ${provider} 的 API Key，请在设置中配置`)
  }

  const adapter = getAdapter(provider)
  const prompt = buildTaskPrompt(task, input)
  const systemPrompt = SYSTEM_PROMPTS[task]

  try {
    const response = await adapter.chat({
      prompt,
      systemPrompt,
      images,
      apiKey,
      baseUrl,
      temperature: 0.5,
      maxTokens: 4096,
    })

    return parseAIResponse(response.content, fallback)
  } catch (err) {
    console.error(`[AI Service] ${task} failed with ${provider}:`, err)
    throw err
  }
}

// Credit check helper
function checkAndSpendCredits(module: string, cost: number): void {
  const creditStore = useCreditStore.getState()
  const check = creditStore.check(cost)
  if (!check.enough) {
    throw new Error(
      `积分不足，本次分析需要${cost}积分，您当前余额${check.remaining}积分。请前往充值。`
    )
  }
  creditStore.spend(cost, module, module)
}

// ============================================
// AI Service API
// ============================================

export const aiService = {
  /** Switch AI provider */
  setProvider(provider: ModelProvider) {
    useModelStore.getState().setCurrentProvider(provider)
  },

  /** Check if current provider is configured */
  get isConfigured() {
    const state = useModelStore.getState()
    if (state.currentProvider === 'mock') return true
    const config = state.getActiveConfig()
    return !!config?.apiKey
  },

  /** Get current provider name */
  get currentProvider(): ModelProvider {
    return useModelStore.getState().currentProvider
  },

  /** Analyze location/site selection */
  async analyzeLocation(input: LocationInput, images?: File[]): Promise<LocationResult> {
    checkAndSpendCredits('选址评估', 10)
    return callAI('location', input, mockLocationResult, images)
  },

  /** Diagnose business health */
  async diagnoseHealth(input: HealthInput, images?: File[]): Promise<HealthResult> {
    checkAndSpendCredits('经营诊断', 10)
    return callAI('health', input, mockHealthResult, images)
  },

  /** Analyze shelf display */
  async analyzeShelf(input: ShelfInput, images?: File[]): Promise<ShelfResult> {
    checkAndSpendCredits('货架陈列', 10)
    return callAI('shelf', input, mockShelfResult, images)
  },

  /** Optimize product selection */
  async analyzeProduct(input: ProductInput, images?: File[]): Promise<ProductResult> {
    checkAndSpendCredits('选品优化', 10)
    return callAI('product', input, mockProductResult, images)
  },

  /** Analyze customer behavior */
  async analyzeCustomer(input: CustomerInput, images?: File[]): Promise<CustomerResult> {
    checkAndSpendCredits('客群分析', 10)
    return callAI('customer', input, mockCustomerResult, images)
  },

  /** Review contract/lease */
  async analyzeContract(input: ContractInput, images?: File[]): Promise<ContractResult> {
    checkAndSpendCredits('合同审核', 10)
    return callAI('contract', input, mockContractResult, images)
  },

  /** Generate comprehensive report */
  async generateReport(input: ReportInput, images?: File[]): Promise<ReportResult> {
    checkAndSpendCredits('诊断报告', 20)
    return callAI('report', input, mockReportResult, images)
  },

  /** General AI chat (for assistant module) */
  async chat(message: string, _context?: string): Promise<string> {
    const { provider, apiKey, baseUrl } = getCurrentConfig()

    if (provider === 'mock') {
      await delay(800)
      // Return preset mock response based on message keywords
      const msg = message.toLowerCase()
      if (msg.includes('烟草')) return '办理烟草证需要：1)营业执照 2)经营场所证明 3)向当地烟草专卖局申请。一般7-15个工作日下证。建议尽早申请，烟客流是最稳定的。'
      if (msg.includes('竞争') || msg.includes('隔壁')) return '应对隔壁竞争的策略：1)差异化选品（鲜食/现制是零食店做不了的）2)会员体系锁定客户 3)烟草证稳住客流 4)提升服务体验。'
      if (msg.includes('毛利')) return '便利店正常毛利率：综合20-25%，饮料35-40%，零食25-30%，鲜食50-60%。低于18%需要优化结构。'
      return '这是一个很好的问题！根据大刘老师20年的经验，建议您关注三个核心：选址要选对人流交汇点，经营要做好差异化选品，服务要建立熟客关系。您想深入了解哪个方面？'
    }

    if (!apiKey) throw new Error(`未配置 ${provider} 的 API Key`)

    const adapter = getAdapter(provider)
    const response = await adapter.chat({
      prompt: message,
      systemPrompt: SYSTEM_PROMPTS.chat,
      apiKey,
      baseUrl,
      temperature: 0.8,
      maxTokens: 2048,
    })

    return response.content
  },
}
