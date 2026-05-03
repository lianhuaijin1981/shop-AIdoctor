export interface CustomerInput {
  storeId: string
  dateRange: [string, string]
  transactionData?: { time: string; amount: number; customerId?: string }[]
  reviewData?: { platform: string; rating: number; content: string; date: string }[]
}

export interface FlowData {
  hour: number
  weekday: number
  weekend: number
}

export interface RFMData {
  segment: string
  count: number
  percentage: number
  avgRecency: number
  avgFrequency: number
  avgMonetary: number
  characteristics: string[]
  strategy: string
}

export interface ChurnRiskCustomer {
  customerId: string
  lastVisit: string
  totalVisits: number
  totalSpending: number
  riskLevel: 'high' | 'medium' | 'low'
  reason: string
  retainSuggestion: string
}

export interface ReviewData {
  platform: string
  totalReviews: number
  avgRating: number
  positiveRatio: number
  negativeRatio: number
  topKeywords: { word: string; count: number; sentiment: 'pos' | 'neg' }[]
  recentReviews: { content: string; rating: number; date: string }[]
}

export interface CustomerResult {
  overallScore: number
  flowData: FlowData[]
  peakHours: number[]
  rfmData: RFMData[]
  churnRiskList: ChurnRiskCustomer[]
  reviewAnalysis: ReviewData
  summary: string
}
