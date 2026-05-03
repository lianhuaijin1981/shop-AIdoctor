// ============================================
// Kimi Adapter — Moonshot AI (OpenAI-compatible)
// Docs: https://platform.moonshot.cn/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, parseOpenAIResponse, buildOpenAIVisionMessages } from './base'

export const kimiModelInfo: ModelInfo = {
  id: 'kimi',
  name: 'Kimi 2.5',
  vendor: '月之暗面',
  description: '国内领先的长文本大模型，擅长复杂推理和多模态理解',
  modelId: 'moonshot-v1-8k',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://api.moonshot.cn/v1',
  apiKeyUrl: 'https://platform.moonshot.cn/',
  docsUrl: 'https://platform.moonshot.cn/docs/',
}

export const kimiAdapter: ModelAdapter = {
  info: kimiModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = kimiModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const messages = images && images.length > 0
      ? await buildOpenAIVisionMessages(prompt, images, systemPrompt)
      : [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ]

    const body = {
      model: kimiModelInfo.modelId,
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
      throw wrapError('kimi', err)
    }
  },
}
