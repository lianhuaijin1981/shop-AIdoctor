export interface LocationInput {
  address: string
  city: string
  area: number
  monthlyRent: number
  industry: string
  targetCustomers: string[]
}

export interface ScoreDimension {
  name: string
  score: number
  weight: number
}

export interface POI {
  type: string
  name: string
  distance: number
  count: number
}

export interface Competitor {
  name: string
  brand: string
  distance: number
  type: string
  status: string
}

export interface RentAnalysis {
  monthlyRent: number
  area: number
  rentPerSqm: number
  industryAvg: number
  rentRatio: number
  industryAvgRatio: number
  verdict: string
}

export interface PaybackPeriod {
  months: number
  investment: number
  monthlyProfit: number
  confidence: string
}

export interface LocationResult {
  overallScore: number
  dimensions: ScoreDimension[]
  districtType: string
  pois: POI[]
  competitors: Competitor[]
  rentAnalysis: RentAnalysis
  paybackPeriod: PaybackPeriod
  suggestions: string[]
}
