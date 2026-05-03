// ============================================
// AI Model Type Definitions
// ============================================

/** Supported AI model providers */
export type ModelProvider =
  | 'mock'
  | 'kimi'
  | 'doubao'
  | 'qianwen'
  | 'glm'
  | 'deepseek'
  | 'minimax'
  | 'claude'
  | 'gemini'
  | 'openai'

/** Human-readable model info */
export interface ModelInfo {
  id: ModelProvider
  name: string
  vendor: string
  description: string
  modelId: string
  supportsVision: boolean
  supportsStreaming: boolean
  recommended: boolean
  defaultBaseUrl: string
  apiKeyUrl: string
  docsUrl: string
}

/** Per-model configuration stored by user */
export interface ModelConfig {
  provider: ModelProvider
  apiKey: string
  baseUrl: string
  modelId: string
  enabled: boolean
  temperature: number
  maxTokens: number
}

/** Unified chat request options */
export interface ChatOptions {
  prompt: string
  systemPrompt?: string
  images?: File[]
  temperature?: number
  maxTokens?: number
}

/** Unified chat response */
export interface ChatResponse {
  content: string
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
  model?: string
}

/** Unified adapter interface — every model implements this */
export interface ModelAdapter {
  readonly info: ModelInfo
  chat(options: ChatOptions & { apiKey: string; baseUrl?: string }): Promise<ChatResponse>
}

/** AI service mode */
export type AIServiceMode = 'mock' | 'real'

/** Store-diagnosis task types for prompt routing */
export type DiagnosisTask =
  | 'location'
  | 'health'
  | 'shelf'
  | 'product'
  | 'customer'
  | 'contract'
  | 'report'
  | 'chat'
