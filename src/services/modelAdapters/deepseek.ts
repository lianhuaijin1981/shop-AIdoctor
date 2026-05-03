// ============================================
// Deepseek Adapter — OpenAI-compatible
// Docs: https://platform.deepseek.com/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, parseOpenAIResponse, buildOpenAIVisionMessages } from './base'

export const deepseekModelInfo: ModelInfo = {
  id: 'deepseek',
  name: 'DeepSeek V3',
  vendor: 'DeepSeek',
  description: '高性价比开源大模型，推理能力强，支持多模态',
  modelId: 'deepseek-chat',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://api.deepseek.com',
  apiKeyUrl: 'https://platform.deepseek.com/',
  docsUrl: 'https://platform.deepseek.com/docs/',
}

export const deepseekAdapter: ModelAdapter = {
  info: deepseekModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = deepseekModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const messages = images && images.length > 0
      ? await buildOpenAIVisionMessages(prompt, images, systemPrompt)
      : [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ]

    const body = {
      model: deepseekModelInfo.modelId,
      messages,
      temperature,
      max_tokens: maxTokens,
      response_format: { type: 'json_object' },
    }

    try {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const err = await res.text()
        throw new Error(`HTTP ${res.status}: ${err}`)
      }

      const json = await res.json()
      return parseOpenAIResponse(json)
    } catch (err) {
      throw wrapError('deepseek', err)
    }
  },
}
