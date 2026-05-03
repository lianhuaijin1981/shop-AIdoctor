export interface ShelfInput {
  storeId: string
  shelfPhotos: string[]
  shelfCount: number
  totalSKUs: number
  categoryMix: { category: string; ratio: number }[]
}

export interface SKUItem {
  id: string
  name: string
  category: string
  position: string
  stockLevel: number
  maxStock: number
  salesVelocity: number
  margin: number
  faceCount: number
}

export interface ShelfIssue {
  id: string
  type: '缺货' | '陈列不当' | '过期' | '价签错误' | '卫生问题'
  skuName: string
  position: string
  severity: 'high' | 'medium' | 'low'
  description: string
  suggestion: string
}

export interface ShelfSuggestion {
  id: string
  title: string
  description: string
  expectedImpact: string
  priority: 'high' | 'medium' | 'low'
  category: string
}

export interface ShelfResult {
  overallScore: number
  skuList: SKUItem[]
  outOfStock: SKUItem[]
  issues: ShelfIssue[]
  goldenZone: {
    status: string
    currentItems: string[]
    recommendedItems: string[]
  }
  crossSellSuggestions: ShelfSuggestion[]
  summary: string
}
