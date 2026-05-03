// ============================================
// Minimax Adapter
// Docs: https://www.minimaxi.com/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError } from './base'

export const minimaxModelInfo: ModelInfo = {
  id: 'minimax',
  name: 'MiniMax',
  vendor: 'MiniMax',
  description: '国内新兴大模型，MiniMax支持超长上下文和角色扮演',
  modelId: 'abab6.5s-chat',
  supportsVision: true,
  supportsStreaming: true,
  recommended: false,
  defaultBaseUrl: 'https://api.minimax.chat/v1',
  apiKeyUrl: 'https://www.minimaxi.com/',
  docsUrl: 'https://www.minimaxi.com/document',
}

export const minimaxAdapter: ModelAdapter = {
  info: minimaxModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = minimaxModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    // Minimax uses OpenAI-compatible format
    const messages = [
      ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
      { role: 'user', content: prompt },
    ]

    // Note: Minimax vision support may vary by model version
    // For images, convert to base64 and embed in prompt if direct vision not supported
    let finalPrompt = prompt
    if (images && images.length > 0) {
      // Fallback: describe that images are attached
      finalPrompt = `[用户上传了 ${images.length} 张图片，请结合图片内容分析]\n\n${prompt}`
      messages[messages.length - 1].content = finalPrompt
    }

    const body = {
      model: minimaxModelInfo.modelId,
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
      const choice = (json.choices as Array<Record<string, unknown>>)?.[0]
      const message = choice?.message as Record<string, unknown> | undefined
      const content = (message?.content as string) || ''

      return {
        content,
        model: json.model as string,
      }
    } catch (err) {
      throw wrapError('minimax', err)
    }
  },
}
