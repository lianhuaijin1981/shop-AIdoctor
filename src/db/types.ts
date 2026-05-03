// ============================================
// Database Type Definitions
// ============================================

/** 用户档案 */
export interface DBUser {
  id: string
  email: string
  name: string
  avatar?: string
  phone?: string
  createdAt: string
  tier: 'free' | 'pro' | 'enterprise'
  monthlyUsage: number
  monthlyLimit: number
  tierExpiresAt?: string
}

/** 商圈类型 */
export type BusinessType =
  | 'community'
  | 'business_district'
  | 'school'
  | 'hospital'
  | 'transport'
  | 'office'
  | 'industrial'
  | 'scenic'
  | 'other'

/** 店铺业态 */
export type StoreType =
  | 'convenience'
  | 'discount'
  | 'education'
  | 'pharmacy'
  | 'tea'
  | 'fastfood'
  | 'fresh'
  | 'stationery'
  | 'tobacco'
  | 'bakery'
  | 'other'

/** 经营模式 */
export type OperationMode =
  | 'self_operated'
  | 'franchise'
  | 'family'
  | 'chain'
  | 'partnership'

/** 商圈类型标签 */
export const BUSINESS_TYPE_LABELS: Record<BusinessType, string> = {
  community: '社区店',
  business_district: '商圈店',
  school: '学校店',
  hospital: '医院店',
  transport: '交通枢纽店',
  office: '写字楼店',
  industrial: '工业区店',
  scenic: '景区店',
  other: '其他',
}

/** 店铺业态标签 */
export const STORE_TYPE_LABELS: Record<StoreType, string> = {
  convenience: '便利店',
  discount: '折扣店',
  education: '教培店',
  pharmacy: '药店',
  tea: '茶饮店',
  fastfood: '快餐店',
  fresh: '生鲜店',
  stationery: '文具店',
  tobacco: '烟酒店',
  bakery: '烘焙店',
  other: '其他',
}

/** 经营模式标签 */
export const OPERATION_MODE_LABELS: Record<OperationMode, string> = {
  self_operated: '自营',
  franchise: '加盟',
  family: '夫妻店',
  chain: '连锁直营',
  partnership: '合伙经营',
}

/** 店铺 */
export interface DBStore {
  id: string
  userId: string
  name: string
  businessType: BusinessType
  storeType: StoreType
  operationMode: OperationMode
  address?: string
  areaSqm?: number
  monthlyRent?: number
  staffCount?: number
  dailyFlow?: number
  createdAt: string
  updatedAt: string
}

/** 诊断模块类型 */
export type DiagnosisModule =
  | 'location'
  | 'health'
  | 'shelf'
  | 'product'
  | 'customer'
  | 'contract'
  | 'report'

/** 诊断记录 */
export interface DBDiagnosis {
  id: string
  storeId: string
  userId: string
  module: DiagnosisModule
  inputData: Record<string, unknown>
  resultData: Record<string, unknown>
  overallScore: number
  provider: string
  status: 'processing' | 'completed' | 'failed'
  createdAt: string
}

/** 媒体文件类型 */
export type MediaType = 'image' | 'audio' | 'pdf' | 'report'

/** 媒体文件 */
export interface DBMedia {
  id: string
  diagnosisId?: string
  storeId: string
  userId: string
  type: MediaType
  fileName: string
  fileUrl: string
  fileSize: number
  mimeType: string
  features?: Record<string, unknown>
  createdAt: string
}

/** 数据库存储模式 */
export type DBMode = 'local' | 'online'

/** 文件上传结果 */
export interface FileUploadResult {
  id: string
  url: string
  fileName: string
  fileSize: number
  mimeType: string
}

/** 数据库操作统一接口 */
export interface DatabaseInterface {
  // 用户操作
  createUser(user: DBUser): Promise<DBUser>
  getUser(id: string): Promise<DBUser | undefined>
  getUserByEmail(email: string): Promise<DBUser | undefined>
  updateUser(id: string, data: Partial<DBUser>): Promise<DBUser>

  // 店铺操作
  createStore(store: DBStore): Promise<DBStore>
  getStores(userId: string): Promise<DBStore[]>
  getStore(id: string): Promise<DBStore | undefined>
  updateStore(id: string, data: Partial<DBStore>): Promise<DBStore>
  deleteStore(id: string): Promise<void>

  // 诊断操作
  createDiagnosis(diag: DBDiagnosis): Promise<DBDiagnosis>
  getDiagnoses(userId: string, storeId?: string): Promise<DBDiagnosis[]>
  getDiagnosis(id: string): Promise<DBDiagnosis | undefined>
  updateDiagnosis(id: string, data: Partial<DBDiagnosis>): Promise<DBDiagnosis>

  // 媒体操作
  saveMedia(media: DBMedia): Promise<DBMedia>
  getMedias(storeId: string, type?: MediaType): Promise<DBMedia[]>
  getMedia(id: string): Promise<DBMedia | undefined>
  deleteMedia(id: string): Promise<void>

  // 文件上传
  uploadFile(file: File, storeId: string, userId: string, type: MediaType): Promise<FileUploadResult>
}
