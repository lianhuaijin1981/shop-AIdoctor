// ============================================
// Qianwen Adapter — Alibaba DashScope
// Docs: https://dashscope.aliyun.com/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, fileToBase64, extractBase64 } from './base'

export const qianwenModelInfo: ModelInfo = {
  id: 'qianwen',
  name: '通义千问 Plus',
  vendor: '阿里云',
  description: '阿里云自研大模型，通义千问VL支持多模态，文档理解能力强',
  modelId: 'qwen-plus',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://dashscope.aliyuncs.com/api/v1',
  apiKeyUrl: 'https://dashscope.aliyun.com/',
  docsUrl: 'https://help.aliyun.com/dashscope/',
}

export const qianwenAdapter: ModelAdapter = {
  info: qianwenModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = qianwenModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const model = images && images.length > 0 ? 'qwen-vl-plus' : qianwenModelInfo.modelId

    let content: unknown
    if (images && images.length > 0) {
      const parts: Array<Record<string, unknown>> = [{ text: prompt }]
      for (const img of images) {
        const { mimeType, base64 } = extractBase64(await fileToBase64(img))
        parts.push({
          image: `data:${mimeType};base64,${base64}`,
        })
      }
      content = parts
    } else {
      content = prompt
    }

    const body = {
      model,
      input: {
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content },
        ],
      },
      parameters: {
        temperature,
        max_tokens: maxTokens,
        result_format: 'message',
      },
    }

    try {
      const res = await fetch(`${baseUrl}/services/aigc/text-generation/generation`, {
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
      const output = json.output as Record<string, unknown>
      const choices = (output?.choices as Array<Record<string, unknown>>) || []
      const firstChoice = choices[0] as Record<string, unknown> | undefined
      const message = firstChoice?.message as Record<string, unknown> | undefined
      const content = (message?.content as string) || ''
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
        model,
      }
    } catch (err) {
      throw wrapError('qianwen', err)
    }
  },
}
