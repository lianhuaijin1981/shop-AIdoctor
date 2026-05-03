// ============================================
// Claude Adapter — Anthropic Messages API
// Docs: https://docs.anthropic.com/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, buildClaudeMessages } from './base'

export const claudeModelInfo: ModelInfo = {
  id: 'claude',
  name: 'Claude 3.5 Sonnet',
  vendor: 'Anthropic',
  description: '业界领先的推理和编程能力，擅长复杂文档分析',
  modelId: 'claude-3-5-sonnet-20241022',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://api.anthropic.com',
  apiKeyUrl: 'https://console.anthropic.com/',
  docsUrl: 'https://docs.anthropic.com/',
}

export const claudeAdapter: ModelAdapter = {
  info: claudeModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = claudeModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    let body: Record<string, unknown>

    if (images && images.length > 0) {
      const msgs = await buildClaudeMessages(prompt, images, systemPrompt)
      body = {
        model: claudeModelInfo.modelId,
        system: msgs.system,
        messages: msgs.messages,
        max_tokens: maxTokens,
        temperature,
      }
    } else {
      body = {
        model: claudeModelInfo.modelId,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: maxTokens,
        temperature,
      }
    }

    try {
      const res = await fetch(`${baseUrl}/v1/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const err = await res.text()
        throw new Error(`HTTP ${res.status}: ${err}`)
      }

      const json = await res.json()
      const content = (json.content as Array<{ text: string }>)?.[0]?.text || ''
      const usage = json.usage as Record<string, number> | undefined

      return {
        content,
        usage: usage
          ? {
              promptTokens: usage.input_tokens || 0,
              completionTokens: usage.output_tokens || 0,
              totalTokens: (usage.input_tokens || 0) + (usage.output_tokens || 0),
            }
          : undefined,
        model: json.model as string,
      }
    } catch (err) {
      throw wrapError('claude', err)
    }
  },
}
