// ============================================
// Doubao Adapter — ByteDance Volcano Engine (OpenAI-compatible)
// Docs: https://www.volcengine.com/product/doubao
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, parseOpenAIResponse, buildOpenAIVisionMessages } from './base'

export const doubaoModelInfo: ModelInfo = {
  id: 'doubao',
  name: '豆包 Pro',
  vendor: '字节跳动',
  description: '字节跳动自研大模型，中文理解能力突出，性价比高',
  modelId: 'doubao-pro-32k',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://ark.cn-beijing.volces.com/api/v3',
  apiKeyUrl: 'https://console.volcengine.com/ark/',
  docsUrl: 'https://www.volcengine.com/docs/82379/',
}

export const doubaoAdapter: ModelAdapter = {
  info: doubaoModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = doubaoModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const messages = images && images.length > 0
      ? await buildOpenAIVisionMessages(prompt, images, systemPrompt)
      : [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ]

    const body = {
      model: doubaoModelInfo.modelId,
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
      throw wrapError('doubao', err)
    }
  },
}
