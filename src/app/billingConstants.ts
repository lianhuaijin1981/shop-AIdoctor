export interface CreditCost {
  module: string
  label: string
  cost: number
  icon: string
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  纯积分制 · 消费标准                                                       */
/* ─────────────────────────────────────────────────────────────────────────── */

export const CREDIT_COSTS: CreditCost[] = [
  { module: 'location', label: 'AI选址评估', cost: 10, icon: 'MapPin' },
  { module: 'health', label: 'AI经营诊断', cost: 10, icon: 'Activity' },
  { module: 'shelf', label: 'AI货架陈列', cost: 10, icon: 'Camera' },
  { module: 'product', label: 'AI选品优化', cost: 10, icon: 'Layers' },
  { module: 'customer', label: 'AI客群分析', cost: 10, icon: 'Users' },
  { module: 'contract', label: 'AI合同审核', cost: 10, icon: 'FileText' },
  { module: 'report', label: 'AI诊断报告', cost: 20, icon: 'ClipboardList' },
  { module: 'assistant', label: 'AI助手对话', cost: 2, icon: 'GraduationCap' },
]

/* ─────────────────────────────────────────────────────────────────────────── */
/*  充值档位                                                                 */
/* ─────────────────────────────────────────────────────────────────────────── */

export interface RechargeTier {
  id: string
  amount: number       // ¥ 金额
  credits: number      // 获得积分
  bonus: number        // 赠送积分
  label: string
  color: string        // tailwind color name
  recommended?: boolean
}

export const RECHARGE_TIERS: RechargeTier[] = [
  { id: 't10', amount: 10, credits: 10, bonus: 0, label: '体验', color: 'slate' },
  { id: 't50', amount: 50, credits: 50, bonus: 10, label: '入门', color: 'sky' },
  { id: 't100', amount: 100, credits: 100, bonus: 20, label: '推荐', color: 'amber', recommended: true },
  { id: 't200', amount: 200, credits: 200, bonus: 60, label: '进阶', color: 'emerald' },
  { id: 't500', amount: 500, credits: 500, bonus: 250, label: '专业', color: 'violet' },
  { id: 't1000', amount: 1000, credits: 1000, bonus: 1000, label: '企业', color: 'rose' },
]

/* ─────────────────────────────────────────────────────────────────────────── */
/*  功能 → 名称映射（AI诊断模块）                                             */
/* ─────────────────────────────────────────────────────────────────────────── */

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

/* ─────────────────────────────────────────────────────────────────────────── */
/*  功能描述                                                                 */
/* ─────────────────────────────────────────────────────────────────────────── */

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

/* ─────────────────────────────────────────────────────────────────────────── */
/*  10大板块 · 60+ 权益清单                                                   */
/* ─────────────────────────────────────────────────────────────────────────── */

export interface FeatureCategory {
  id: string
  emoji: string
  title: string
  features: string[]
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    id: 'store',
    emoji: '🏪',
    title: '店铺基础',
    features: [
      '店铺信息管理',
      '店铺分类配置（商圈×业态×模式）',
      '营业时间管理',
      '多店铺切换',
      '店铺位置地图标注',
      '店铺二维码生成',
    ],
  },
  {
    id: 'ai',
    emoji: '🧠',
    title: 'AI诊断',
    features: [
      'AI选址评估 — 10积分/次',
      'AI经营诊断 — 10积分/次',
      'AI货架陈列 — 10积分/次',
      'AI选品优化 — 10积分/次',
      'AI客群分析 — 10积分/次',
      'AI合同审核 — 10积分/次',
      'AI诊断报告 — 20积分/次',
      'AI助手对话 — 2积分/次',
    ],
  },
  {
    id: 'data',
    emoji: '📊',
    title: '数据分析',
    features: [
      '经营看板总览',
      '销售趋势分析',
      '利润分析报表',
      '库存预警提醒',
      '同比环比分析',
      '时段销售分析',
      '品类销售排行',
      '坪效分析',
      '客单价趋势',
      '转化率追踪',
    ],
  },
  {
    id: 'marketing',
    emoji: '🎯',
    title: '营销工具',
    features: [
      '促销方案建议',
      '会员管理系统',
      '优惠券生成',
      '营销活动策划',
      '朋友圈文案生成',
      '节日营销提醒',
      '满减策略推荐',
      '会员生日提醒',
    ],
  },
  {
    id: 'supply',
    emoji: '📦',
    title: '供应链',
    features: [
      '供应商管理',
      '智能采购建议',
      '库存优化分析',
      '临期商品预警',
      '订货提醒',
      '进货成本分析',
      '供应商比价',
      '周转率分析',
    ],
  },
  {
    id: 'finance',
    emoji: '💰',
    title: '财务管理',
    features: [
      '收支记录管理',
      '成本结构分析',
      '智能定价建议',
      '盈亏平衡点计算',
      '现金流预测',
      '毛利率分析',
      '费用分类统计',
      '月度对账单',
    ],
  },
  {
    id: 'staff',
    emoji: '👥',
    title: '员工管理',
    features: [
      '排班管理',
      '绩效考核',
      '提成自动计算',
      '培训资料库',
      'AI招聘助手',
      '考勤记录',
      '工时统计',
      '薪资概览',
    ],
  },
  {
    id: 'sync',
    emoji: '📱',
    title: '多端同步',
    features: [
      'Web端管理后台',
      'iOS原生应用',
      'Android原生应用',
      '鸿蒙系统适配',
      'PWA离线访问',
      '数据云端备份',
      '多端实时同步',
    ],
  },
  {
    id: 'security',
    emoji: '🔒',
    title: '安全合规',
    features: [
      '端到端数据加密',
      '隐私保护合规',
      '细粒度权限管理',
      '操作日志审计',
      '合规检查提醒',
      '数据备份恢复',
      '账号安全保护',
    ],
  },
  {
    id: 'bonus',
    emoji: '🎁',
    title: '积分福利',
    features: [
      '注册即送100积分',
      '每日签到 +2积分',
      '分享朋友圈 +5积分',
      '邀请好友 +20积分',
      '活动 bonus 加成',
      '积分永久有效',
      '随时退款保障',
    ],
  },
]

/* ─────────────────────────────────────────────────────────────────────────── */
/*  权益总计                                                                 */
/* ─────────────────────────────────────────────────────────────────────────── */

export const TOTAL_FEATURE_COUNT = FEATURE_CATEGORIES.reduce(
  (sum, cat) => sum + cat.features.length,
  0
)
