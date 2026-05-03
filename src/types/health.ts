export interface HealthInput {
  storeName: string
  monthlyRevenue: number
  monthlyCost: number
  staffCount: number
  area: number
  operatingDays: number
  inventoryValue: number
  productCategories: string[]
}

export interface HealthMetric {
  name: string
  value: number
  unit: string
  benchmark: number
  status: 'good' | 'warning' | 'danger' | 'normal'
  trend: number
}

export interface Problem {
  id: string
  title: string
  severity: 'high' | 'medium' | 'low'
  category: string
  description: string
  impact: string
}

export interface ActionItem {
  id: string
  title: string
  priority: 'high' | 'medium' | 'low'
  deadline: string
  category: string
  expectedImpact: string
}

export interface ActionPlan {
  items: ActionItem[]
  summary: string
}

export interface HealthResult {
  overallScore: number
  dimensions: { name: string; score: number; weight: number }[]
  metrics: HealthMetric[]
  problems: Problem[]
  actionPlan: ActionPlan
  summary: string
}
