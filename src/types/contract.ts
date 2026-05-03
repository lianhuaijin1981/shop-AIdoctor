export interface ContractInput {
  contractType: 'lease' | 'supply' | 'franchise' | 'service'
  contractText: string
  monthlyRent?: number
  area?: number
  contractTerm?: number
  startDate?: string
}

export interface Clause {
  id: string
  title: string
  content: string
  type: '租金' | '期限' | '违约责任' | '续租' | '装修' | '转让' | '其他'
  riskLevel: 'high' | 'medium' | 'low' | 'none'
  explanation: string
}

export interface RiskItem {
  id: string
  title: string
  description: string
  severity: 'high' | 'medium' | 'low'
  clauseRef: string
  suggestion: string
}

export interface RentComparison {
  area: number
  monthlyRent: number
  perSqmPrice: number
  marketAvg: number
  diffPercent: number
  verdict: string
}

export interface NegotiationTip {
  id: string
  title: string
  content: string
  priority: 'high' | 'medium' | 'low'
  script: string
}

export interface ContractResult {
  overallScore: number
  clauses: Clause[]
  risks: RiskItem[]
  rentComparison?: RentComparison
  negotiationTips: NegotiationTip[]
  summary: string
}
