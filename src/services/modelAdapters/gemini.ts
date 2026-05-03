// ============================================
// Gemini Adapter — Google Generative Language API
// Docs: https://ai.google.dev/
// ============================================

import type { ModelAdapter, ModelInfo, ChatResponse } from '../../types/model'
import { wrapError, buildGeminiParts } from './base'

export const geminiModelInfo: ModelInfo = {
  id: 'gemini',
  name: 'Gemini 1.5 Pro',
  vendor: 'Google',
  description: '原生多模态大模型，支持超长上下文和视频理解',
  modelId: 'gemini-1.5-pro',
  supportsVision: true,
  supportsStreaming: true,
  recommended: true,
  defaultBaseUrl: 'https://generativelanguage.googleapis.com',
  apiKeyUrl: 'https://aistudio.google.com/',
  docsUrl: 'https://ai.google.dev/docs/',
}

export const geminiAdapter: ModelAdapter = {
  info: geminiModelInfo,

  async chat(options): Promise<ChatResponse> {
    const { prompt, systemPrompt, images, apiKey, baseUrl = geminiModelInfo.defaultBaseUrl, temperature = 0.7, maxTokens = 4096 } = options

    const parts = images && images.length > 0
      ? await buildGeminiParts(prompt, images)
      : [{ text: prompt }]

    const body = {
      contents: [{ role: 'user', parts }],
      systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
        responseMimeType: 'application/json',
      },
    }

    try {
      const res = await fetch(
        `${baseUrl}/v1beta/models/${geminiModelInfo.modelId}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      )

      if (!res.ok) {
        const err = await res.text()
        throw new Error(`HTTP ${res.status}: ${err}`)
      }

      const json = await res.json()
      const candidates = json.candidates as Array<Record<string, unknown>>
      const content = (candidates?.[0]?.content as Record<string, unknown>)?.parts as Array<{ text: string }>
      const text = content?.[0]?.text || ''

      return {
        content: text,
        usage: undefined,
        model: geminiModelInfo.modelId,
      }
    } catch (err) {
      throw wrapError('gemini', err)
    }
  },
}
