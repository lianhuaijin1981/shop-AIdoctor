export interface ProductInput {
  storeId: string
  currentSKUs: string[]
  salesData: { sku: string; quantity: number; revenue: number }[]
  targetCustomers: string[]
  storeLocation: string
  storeType: string
}

export interface CustomerProfile {
  segment: string
  percentage: number
  avgAge: number
  avgSpending: number
  preferences: string[]
  visitFrequency: string
}

export interface SKUAnalysis {
  category: string
  currentCount: number
  recommendedCount: number
  currentRatio: number
  recommendedRatio: number
  topPerformers: string[]
  underperformers: string[]
}

export interface PricingSuggestion {
  sku: string
  currentPrice: number
  suggestedPrice: number
  reason: string
  expectedChange: number
}

export interface SeasonalProduct {
  name: string
  category: string
  reason: string
  expectedDemand: '高' | '中' | '低'
  margin: number
}

export interface ProductResult {
  overallScore: number
  customerProfiles: CustomerProfile[]
  skuStructure: SKUAnalysis[]
  seasonalTop10: SeasonalProduct[]
  pricingSuggestions: PricingSuggestion[]
  newProductRecommendations: string[]
  summary: string
}
