/**
 * Store Classification Constants
 * 店铺三维度分类体系：商圈类型 + 店铺业态 + 经营模式
 */

import type { LucideIcon } from 'lucide-react'
import {
  Home,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Bus,
  Building2,
  Factory,
  Mountain,
  Store,
  Percent,
  BookOpen,
  Pill,
  Coffee,
  UtensilsCrossed,
  Apple,
  PenTool,
  Package,
  Cake,
  User,
  Handshake,
  Users,
  Building,
  UsersRound,
} from 'lucide-react'

export interface BusinessTypeItem {
  id: string
  label: string
  icon: LucideIcon
  description: string
}

export interface StoreTypeItem {
  id: string
  label: string
  icon: LucideIcon
}

export interface OperationModeItem {
  id: string
  label: string
  icon: LucideIcon
  description: string
}

// Dimension 1: 商圈类型
export const BUSINESS_TYPES: BusinessTypeItem[] = [
  { id: 'community', label: '社区店', icon: Home, description: '周边居民区为主' },
  { id: 'commercial', label: '商圈店', icon: ShoppingBag, description: '商业中心/步行街' },
  { id: 'school', label: '学校店', icon: GraduationCap, description: '中小学/大学周边' },
  { id: 'hospital', label: '医院店', icon: HeartPulse, description: '医院/诊所附近' },
  { id: 'transport', label: '交通枢纽店', icon: Bus, description: '地铁站/公交站/火车站' },
  { id: 'office', label: '写字楼店', icon: Building2, description: 'CBD/办公区' },
  { id: 'industrial', label: '工业区店', icon: Factory, description: '工厂/开发区' },
  { id: 'scenic', label: '景区店', icon: Mountain, description: '旅游景点' },
]

// Dimension 2: 店铺业态
export const STORE_TYPES: StoreTypeItem[] = [
  { id: 'convenience', label: '便利店', icon: Store },
  { id: 'discount', label: '折扣店', icon: Percent },
  { id: 'education', label: '教培店', icon: BookOpen },
  { id: 'pharmacy', label: '药店', icon: Pill },
  { id: 'teadrink', label: '茶饮店', icon: Coffee },
  { id: 'fastfood', label: '快餐店', icon: UtensilsCrossed },
  { id: 'fresh', label: '生鲜店', icon: Apple },
  { id: 'stationery', label: '文具店', icon: PenTool },
  { id: 'tobacco', label: '烟酒店', icon: Package },
  { id: 'bakery', label: '烘焙店', icon: Cake },
]

// Dimension 3: 经营模式
export const OPERATION_MODES: OperationModeItem[] = [
  { id: 'self', label: '自营', icon: User, description: '自主经营，独立管理' },
  { id: 'franchise', label: '加盟', icon: Handshake, description: '品牌加盟，统一运营' },
  { id: 'couple', label: '夫妻店', icon: Users, description: '家庭经营，灵活管理' },
  { id: 'chain', label: '连锁直营', icon: Building, description: '品牌直营，标准化管理' },
  { id: 'partnership', label: '合伙经营', icon: UsersRound, description: '多人合伙，共同管理' },
]

// Label lookup helpers
export function getBusinessTypeLabel(id: string): string {
  return BUSINESS_TYPES.find((t) => t.id === id)?.label ?? id
}

export function getStoreTypeLabel(id: string): string {
  return STORE_TYPES.find((t) => t.id === id)?.label ?? id
}

export function getOperationModeLabel(id: string): string {
  return OPERATION_MODES.find((m) => m.id === id)?.label ?? id
}

export function getBusinessTypeItem(id: string): BusinessTypeItem | undefined {
  return BUSINESS_TYPES.find((t) => t.id === id)
}

export function getStoreTypeItem(id: string): StoreTypeItem | undefined {
  return STORE_TYPES.find((t) => t.id === id)
}

export function getOperationModeItem(id: string): OperationModeItem | undefined {
  return OPERATION_MODES.find((m) => m.id === id)
}
