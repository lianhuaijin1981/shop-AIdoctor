export interface ReportInput {
  storeName: string
  reportType: 'comprehensive' | 'location' | 'health' | 'shelf' | 'product' | 'customer' | 'contract'
  modules: string[]
  dateRange: [string, string]
}

export interface PriorityItem {
  id: string
  title: string
  module: string
  priority: 'P0' | 'P1' | 'P2'
  impact: string
  effort: string
  deadline: string
  action: string
}

export interface ReportSection {
  id: string
  title: string
  module: string
  score: number
  summary: string
  keyFindings: string[]
  suggestions: string[]
}

export interface PlanPhase {
  phase: string
  days: string
  items: { title: string; description: string; expectedResult: string }[]
}

export interface ReportResult {
  overallScore: number
  storeName: string
  generatedAt: string
  sections: ReportSection[]
  priorities: PriorityItem[]
  actionPlan: PlanPhase[]
  summary: string
}
