// ============================================
// GLM Adapter — Zhipu AI (OpenAI-compatible)
// Docs: https://open.bigmodel.cn/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, parseOpenAIResponse, buildOpenAIVisionMessages } from './base'

export const glmModelInfo: ModelInfo = {
  id: 'glm',
  name: 'GLM-4',
  vendor: '智谱AI',
  description: '清华系国产大模型，GLM-4V支持多模态，中文推理能力优秀',
  modelId: 'glm-4',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://open.bigmodel.cn/api/paas/v4',
  apiKeyUrl: 'https://open.bigmodel.cn/',
  docsUrl: 'https://open.bigmodel.cn/dev/howuse/glm-4',
}

export const glmAdapter: ModelAdapter = {
  info: glmModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = glmModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const model = images && images.length > 0 ? 'glm-4v' : glmModelInfo.modelId

    const messages = images && images.length > 0
      ? await buildOpenAIVisionMessages(prompt, images, systemPrompt)
      : [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ]

    const body = {
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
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
      throw wrapError('glm', err)
    }
  },
}
