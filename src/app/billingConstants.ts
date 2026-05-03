export const TIER_LABELS: Record<string, string> = {
  free: '免费版',
  pro: '专业版',
  enterprise: '企业版',
}

export const TIER_PRICES: Record<string, number> = {
  free: 0,
  pro: 99,
  enterprise: 499,
}

export const TIER_PRICES_YEARLY: Record<string, number> = {
  free: 0,
  pro: 79,
  enterprise: 399,
}

export const TIER_LIMITS: Record<string, number> = {
  free: 3,
  pro: 999,
  enterprise: 9999,
}

export const FEATURE_TIERS: Record<string, string> = {
  location: 'free',
  health: 'free',
  shelf: 'free',
  assistant: 'free',
  product: 'pro',
  customer: 'pro',
  contract: 'pro',
  report: 'pro',
}

export const MODULE_TO_FEATURE: Record<string, string> = {
  location: '选址评估',
  health: '经营诊断',
  shelf: '货架陈列',
  product: '选品优化',
  customer: '客群分析',
  contract: '合同审核',
  report: '诊断报告',
  assistant: 'AI助手',
}

export const FEATURE_DESCRIPTIONS: Record<string, string> = {
  location: '智能选址评估，分析人流量、竞争环境、租金水平',
  health: '全面经营诊断，识别经营瓶颈与优化方向',
  shelf: '货架陈列分析，发现缺货与陈列优化机会',
  product: '智能选品推荐，基于客群数据优化商品结构',
  customer: '深度客群画像分析，精准营销建议',
  contract: '合同风险智能审核，规避法律风险',
  report: '完整诊断报告生成，支持PDF导出',
  assistant: 'AI智能助手，7x24小时在线答疑',
}

export const TIER_FEATURES: Record<string, string[]> = {
  free: ['location', 'health', 'shelf', 'assistant'],
  pro: ['location', 'health', 'shelf', 'assistant', 'product', 'customer', 'contract', 'report'],
  enterprise: ['location', 'health', 'shelf', 'assistant', 'product', 'customer', 'contract', 'report'],
}

export const COMPARISON_FEATURES = [
  { key: 'ai_analysis', label: 'AI分析次数', free: '3次/月', pro: '无限次', enterprise: '无限次' },
  { key: 'stores', label: '店铺管理数量', free: '1个', pro: '3个', enterprise: '无限' },
  { key: 'modules', label: 'AI诊断模块', free: '4个', pro: '8个', enterprise: '8个+' },
  { key: 'reports', label: '诊断报告', free: '基础报告', pro: '完整报告 + PDF', enterprise: '定制报告' },
  { key: 'response', label: 'AI响应速度', free: '标准', pro: '优先', enterprise: '专属通道' },
  { key: 'support', label: '客户支持', free: '社区支持', pro: '邮件支持', enterprise: '专属客服' },
  { key: 'api', label: 'API接口', free: false, pro: false, enterprise: true },
  { key: 'custom_model', label: '定制诊断模型', free: false, pro: false, enterprise: true },
  { key: 'team', label: '团队协作', free: false, pro: false, enterprise: true },
  { key: 'data_export', label: '数据导出', free: false, pro: 'PDF导出', enterprise: '全格式导出' },
]
