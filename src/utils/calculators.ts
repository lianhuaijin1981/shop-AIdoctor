export function calcEfficiency(revenue: number, area: number): number {
  if (!area) return 0
  return Math.round(revenue / area)
}

export function calcPayback(investment: number, monthlyProfit: number): number {
  if (!monthlyProfit) return Infinity
  return Math.round(investment / monthlyProfit)
}

export function calcRentRatio(monthlyRent: number, monthlyRevenue: number): number {
  if (!monthlyRevenue) return 0
  return parseFloat(((monthlyRent / monthlyRevenue) * 100).toFixed(1))
}

export function calcInventoryTurnover(costOfGoodsSold: number, avgInventory: number): number {
  if (!avgInventory) return 0
  return parseFloat((costOfGoodsSold / avgInventory).toFixed(1))
}

export function calcStaffEfficiency(revenue: number, staffCount: number): number {
  if (!staffCount) return 0
  return Math.round(revenue / staffCount)
}

export function calcGrowthRate(current: number, previous: number): number {
  if (!previous) return 0
  return parseFloat((((current - previous) / previous) * 100).toFixed(1))
}
