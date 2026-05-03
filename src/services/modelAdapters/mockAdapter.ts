// ============================================
// Mock Adapter — Default fallback, no API key needed
// ============================================

import type { ModelAdapter, ModelInfo, ChatOptions, ChatResponse } from '../../types/model'

export const mockModelInfo: ModelInfo = {
  id: 'mock',
  name: '模拟模式',
  vendor: '本地',
  description: '使用预置模拟数据，无需联网即可体验完整功能',
  modelId: 'mock',
  supportsVision: true,
  supportsStreaming: false,
  recommended: true,
  defaultBaseUrl: '',
  apiKeyUrl: '',
  docsUrl: '',
}

export const mockAdapter: ModelAdapter = {
  info: mockModelInfo,

  async chat(_options: ChatOptions & { apiKey: string; baseUrl?: string }): Promise<ChatResponse> {
    // Return a marker that tells aiService to use mockData.ts
    return {
      content: '__MOCK__',
    }
  },
}
