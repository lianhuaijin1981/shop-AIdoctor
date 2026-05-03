// ============================================
// Model Adapter Registry
// ============================================

import type { ModelAdapter, ModelInfo, ModelProvider } from '../../types/model'

import { mockAdapter, mockModelInfo } from './mockAdapter'
import { kimiAdapter, kimiModelInfo } from './kimi'
import { doubaoAdapter, doubaoModelInfo } from './doubao'
import { qianwenAdapter, qianwenModelInfo } from './qianwen'
import { glmAdapter, glmModelInfo } from './glm'
import { deepseekAdapter, deepseekModelInfo } from './deepseek'
import { minimaxAdapter, minimaxModelInfo } from './minimax'
import { claudeAdapter, claudeModelInfo } from './claude'
import { geminiAdapter, geminiModelInfo } from './gemini'
import { openaiAdapter, openaiModelInfo } from './openai'

/** Registry of all available model adapters */
export const MODEL_ADAPTERS: Record<ModelProvider, ModelAdapter> = {
  mock: mockAdapter,
  kimi: kimiAdapter,
  doubao: doubaoAdapter,
  qianwen: qianwenAdapter,
  glm: glmAdapter,
  deepseek: deepseekAdapter,
  minimax: minimaxAdapter,
  claude: claudeAdapter,
  gemini: geminiAdapter,
  openai: openaiAdapter,
}

/** Registry of all model info metadata */
export const MODEL_INFOS: Record<ModelProvider, ModelInfo> = {
  mock: mockModelInfo,
  kimi: kimiModelInfo,
  doubao: doubaoModelInfo,
  qianwen: qianwenModelInfo,
  glm: glmModelInfo,
  deepseek: deepseekModelInfo,
  minimax: minimaxModelInfo,
  claude: claudeModelInfo,
  gemini: geminiModelInfo,
  openai: openaiModelInfo,
}

/** Get adapter by provider ID */
export function getAdapter(provider: ModelProvider): ModelAdapter {
  const adapter = MODEL_ADAPTERS[provider]
  if (!adapter) throw new Error(`Unknown model provider: ${provider}`)
  return adapter
}

/** Get model info by provider ID */
export function getModelInfo(provider: ModelProvider): ModelInfo {
  const info = MODEL_INFOS[provider]
  if (!info) throw new Error(`Unknown model provider: ${provider}`)
  return info
}

/** List of domestic (China) providers */
export const DOMESTIC_PROVIDERS: ModelProvider[] = [
  'kimi', 'doubao', 'qianwen', 'glm', 'deepseek', 'minimax',
]

/** List of international providers */
export const INTERNATIONAL_PROVIDERS: ModelProvider[] = [
  'claude', 'gemini', 'openai',
]

/** Default provider */
export const DEFAULT_PROVIDER: ModelProvider = 'kimi'
