// ============================================
// Model Adapter Utilities
// ============================================

import type { ChatResponse } from '../../types/model'

/** Convert a File to base64 data URL */
export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

/** Extract base64 content from data URL */
export function extractBase64(dataUrl: string): { mimeType: string; base64: string } {
  const match = dataUrl.match(/^data:(.+?);base64,(.+)$/)
  if (!match) throw new Error('Invalid data URL')
  return { mimeType: match[1], base64: match[2] }
}

/** Standard error wrapper */
export function wrapError(provider: string, err: unknown): Error {
  const msg = err instanceof Error ? err.message : String(err)
  return new Error(`[${provider}] ${msg}`)
}

/** Parse OpenAI-compatible streaming or non-streaming response */
export function parseOpenAIResponse(json: unknown): ChatResponse {
  const j = json as Record<string, unknown>
  const choice = (j.choices as Array<Record<string, unknown>>)?.[0]
  const message = choice?.message as Record<string, unknown> | undefined
  const content = (message?.content as string) || ''
  const usage = j.usage as Record<string, number> | undefined

  return {
    content,
    usage: usage
      ? {
          promptTokens: usage.prompt_tokens || 0,
          completionTokens: usage.completion_tokens || 0,
          totalTokens: usage.total_tokens || 0,
        }
      : undefined,
    model: (j.model as string) || undefined,
  }
}

/** Build OpenAI-compatible vision message with images */
export async function buildOpenAIVisionMessages(
  prompt: string,
  images: File[],
  systemPrompt?: string
): Promise<Array<Record<string, unknown>>> {
  const messages: Array<Record<string, unknown>> = []

  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt })
  }

  const content: Array<Record<string, unknown>> = [{ type: 'text', text: prompt }]

  for (const img of images) {
    const dataUrl = await fileToBase64(img)
    content.push({
      type: 'image_url',
      image_url: { url: dataUrl, detail: 'high' },
    })
  }

  messages.push({ role: 'user', content })
  return messages
}

/** Build Anthropic Claude message with images */
export async function buildClaudeMessages(
  prompt: string,
  images: File[],
  systemPrompt?: string
): Promise<{
  system?: string
  messages: Array<Record<string, unknown>>
}> {
  const content: Array<Record<string, unknown>> = [
    { type: 'text', text: prompt },
  ]

  for (const img of images) {
    const { mimeType, base64 } = extractBase64(await fileToBase64(img))
    content.push({
      type: 'image',
      source: {
        type: 'base64',
        media_type: mimeType,
        data: base64,
      },
    })
  }

  return {
    system: systemPrompt,
    messages: [{ role: 'user', content }],
  }
}

/** Build Gemini multipart request with images */
export async function buildGeminiParts(
  prompt: string,
  images: File[]
): Promise<Array<Record<string, unknown>>> {
  const parts: Array<Record<string, unknown>> = [{ text: prompt }]

  for (const img of images) {
    const { mimeType, base64 } = extractBase64(await fileToBase64(img))
    parts.push({
      inline_data: {
        mime_type: mimeType,
        data: base64,
      },
    })
  }

  return parts
}

/** Prompt templates for each diagnosis task */
export const SYSTEM_PROMPTS: Record<string, string> = {
  location: `你是一位资深便利店选址专家"大刘老师"。请根据用户提供的地址、街景照片、租金、面积等信息，进行专业的选址评估。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "dimensions": [{"name":"集客力","score":0-100,"weight":0.25},...],
  "districtType": "商圈类型",
  "pois": [{"type":"school/hospital/residential/office","name":"","distance":0,"count":1}],
  "competitors": [{"name":"","brand":"","distance":0,"type":"","status":""}],
  "rentAnalysis": {"monthlyRent":0,"area":0,"rentPerSqm":0,"industryAvg":0,"rentRatio":0,"industryAvgRatio":0,"verdict":"合理/偏高/偏低"},
  "paybackPeriod": {"months":0,"investment":0,"monthlyProfit":0,"confidence":"高/中高/中/低"},
  "suggestions": ["建议1","建议2","建议3","建议4"]
}`,

  health: `你是一位资深便利店经营诊断专家"大刘老师"。请根据用户提供的经营数据，诊断门店健康度并给出优化方案。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "healthLevel": "优秀/良好/一般/需改善",
  "dimensions": [{"name":"营业额","score":0-100,"stars":1-5,"actual":0,"benchmark":0},...],
  "problems": [{"level":"核心/次要","title":"","description":"","impact":"高/中/低","urgency":"立即/短期/中期"}],
  "metrics": [{"name":"","actual":0,"benchmark":0,"unit":"","status":"优秀/良好/警告/危险"}],
  "actionPlans": {
    "shortTerm": [{"day":"1-7","action":"","expectedResult":""}],
    "mediumTerm": [{"day":"8-30","action":"","expectedResult":""}],
    "longTerm": [{"day":"31-90","action":"","expectedResult":""}]
  },
  "suggestions": [""]
}`,

  shelf: `你是一位资深便利店货架陈列专家。请分析用户上传的货架照片，识别商品、检测陈列问题并给出优化建议。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "skuCount": 0,
  "skuCategories": [{"category":"","count":0}],
  "issues": [{"severity":"danger/warning/info","title":"","description":"","location":"","suggestion":""}],
  "goldenZoneItems": [{"name":"","currentPosition":"","suggestedPosition":"","reason":""}],
  "missingTags": [{"sku":"","expectedPrice":""}],
  "outOfStock": [{"sku":"","lastStock":""}],
  "associations": [{"primary":"","secondary":"","currentDistance":"","suggestion":""}],
  "suggestions": [""]
}`,

  product: `你是一位资深便利店选品专家。请根据用户提供的销售数据、客群信息，进行选品优化分析。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "customerProfile": {"ageRange":"","occupation":"","priceSensitivity":"","preference":"","segments":[{"name":"","percent":0,"characteristics":""}]},
  "skuStructure": {"drainage":0,"profit":0,"image":0,"verdict":"合理/利润品偏少/引流品偏少"},
  "categoryPerformance": [{"category":"","sales":0,"profitMargin":0,"trend":"up/down/flat","recommendation":""}],
  "seasonalRecommendations": [{"name":"","category":"","demand":"高/中","expectedMargin":"","reason":""}],
  "longTailItems": [{"sku":"","daysInInventory":0,"lastSale":"","action":"淘汰/降价/捆绑"}],
  "pricingSuggestions": [{"product":"","currentPrice":0,"suggestedPrice":0,"reason":"","expectedImpact":""}],
  "suggestions": [""]
}`,

  customer: `你是一位资深零售数据分析专家。请根据用户提供的客流和销售数据，进行客群行为分析。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "flowByHour": [{"hour":0,"weekday":0,"weekend":0}],
  "peakHours": [{"start":0,"end":0,"type":"早市/午市/晚市/深夜","suggestion":""}],
  "heatZones": [{"zone":"","intensity":"high/medium/low","items":"","suggestion":""}],
  "rfmSegments": [{"segment":"重要价值客户/重要保持客户/新客户/流失风险客户/一般客户","count":0,"percent":0,"avgRecency":0,"avgFrequency":0,"avgMonetary":0,"strategy":""}],
  "churnRisk": [{"customerId":"","lastPurchase":"","frequencyDrop":"","riskScore":0,"riskLevel":"高/中/低","suggestion":""}],
  "reviewSentiment": {"overall":0,"taste":0,"service":0,"environment":0,"value":0,"positiveKeywords":[],"negativeKeywords":[],"recentReviews":[{"content":"","rating":0,"sentiment":"positive/negative/neutral"}]}
}`,

  contract: `你是一位资深商业地产法律顾问。请分析用户上传的租约合同，提取关键条款、识别风险并给出谈判建议。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "riskSummary": {"high":0,"medium":0,"low":0},
  "extractedTerms": [{"clause":"","content":"","riskLevel":"高/中/低","suggestion":""}],
  "rentComparison": {"currentRent":0,"marketAvg":0,"difference":0,"verdict":"合理/偏高/偏低"},
  "negotiationScripts": [{"topic":"","script":"","keyPoints":[""],"fallbackPosition":""}],
  "suggestions": [""]
}`,

  report: `你是一位资深门店运营顾问。请根据各模块的诊断结果，生成一份综合诊断报告。
输出格式必须是JSON：{
  "overallScore": 0-100,
  "storeProfile": {"districtType":"","area":0,"rent":0,"dailyFlow":0},
  "moduleScores": [{"module":"","score":0}],
  "priorities": [{"priority":"P0/P1/P2","title":"","impact":"高/中/低","cost":"高/中/低","deadline":"","action":""}],
  "actionPlan30": [{"no":1,"action":"","owner":"","deadline":"","status":"待开始"}],
  "actionPlan60": [{"no":1,"action":"","owner":"","deadline":"","status":"待开始"}],
  "actionPlan90": [{"no":1,"action":"","owner":"","deadline":"","status":"待开始"}],
  "benchmark": {"metric":"","ourStore":0,"excellentStore":0,"gap":0},
  "expectedBenefit": {"marginIncrease":"","profitIncrease":"","flowIncrease":""}
}`,

  chat: `你是一位资深便利店经营专家"大刘老师"，拥有20年线下零售经验。你擅长选址、经营诊断、货架陈列、选品优化、客群分析和合同谈判。
请用亲切、专业、易懂的中文回答店主的问题。给出具体、可操作的建议，避免空话套话。`,
}
