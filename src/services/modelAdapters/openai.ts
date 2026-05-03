// ============================================
// OpenAI Adapter — GPT-4o / GPT-4o-mini
// Docs: https://platform.openai.com/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, parseOpenAIResponse, buildOpenAIVisionMessages } from './base'

export const openaiModelInfo: ModelInfo = {
  id: 'openai',
  name: 'GPT-4o',
  vendor: 'OpenAI',
  description: '全球领先的旗舰多模态大模型，理解力和生成力极强',
  modelId: 'gpt-4o',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://api.openai.com/v1',
  apiKeyUrl: 'https://platform.openai.com/',
  docsUrl: 'https://platform.openai.com/docs/',
}

export const openaiAdapter: ModelAdapter = {
  info: openaiModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = openaiModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const messages = images && images.length > 0
      ? await buildOpenAIVisionMessages(prompt, images, systemPrompt)
      : [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ]

    const body = {
      model: openaiModelInfo.modelId,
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
      throw wrapError('openai', err)
    }
  },
}
