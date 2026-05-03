export const APP_NAME = 'AI店铺智能诊断系统'
export const APP_VERSION = '1.0.0'

export const MODULES = [
  { id: 'location', name: '选址评估', path: '/location', icon: 'MapPin' },
  { id: 'health', name: '经营诊断', path: '/health', icon: 'Activity' },
  { id: 'shelf', name: '货架陈列', path: '/shelf', icon: 'Layers' },
  { id: 'product', name: '选品优化', path: '/product', icon: 'PackageSearch' },
  { id: 'customer', name: '客群分析', path: '/customer', icon: 'Users' },
  { id: 'contract', name: '合同审核', path: '/contract', icon: 'FileText' },
  { id: 'report', name: '诊断报告', path: '/report', icon: 'ClipboardList' },
  { id: 'assistant', name: 'AI助手', path: '/assistant', icon: 'Bot' },
] as const

export const SCORE_COLORS = {
  excellent: '#10b981',
  good: '#f59e0b',
  poor: '#f43f5e',
} as const
