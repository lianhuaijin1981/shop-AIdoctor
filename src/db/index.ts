// ============================================
// Unified Database Factory
// 根据当前模式（本地/在线）自动选择数据库实现
// ============================================

import { localDatabase } from './localDB'
import { onlineDatabase } from './onlineDB'
import type {
  DBUser,
  DBStore,
  DBDiagnosis,
  DBMedia,
  DBMode,
  MediaType,
  FileUploadResult,
  DatabaseInterface,
} from './types'

// 从 localStorage 读取模式设置，默认为 local
function readModeFromStorage(): DBMode {
  try {
    const stored = localStorage.getItem('db-mode')
    if (stored === 'online') return 'online'
    return 'local'
  } catch {
    return 'local'
  }
}

function saveModeToStorage(mode: DBMode): void {
  try {
    localStorage.setItem('db-mode', mode)
  } catch {
    // localStorage 不可用则静默失败
  }
}

// 当前模式状态（内存中，避免频繁读取 localStorage）
let currentMode: DBMode = readModeFromStorage()

// ============================================
// 模式切换
// ============================================

/** 设置数据库存储模式 */
export function setDBMode(mode: DBMode): void {
  if (mode === 'online' && !onlineDatabase.isConfigured()) {
    console.warn('[DB] Supabase 未配置，自动降级为本地模式')
    currentMode = 'local'
  } else {
    currentMode = mode
  }
  saveModeToStorage(currentMode)
}

/** 获取当前数据库存储模式 */
export function getDBMode(): DBMode {
  return currentMode
}

/** 检查是否可以切换到在线模式 */
export function canSwitchToOnline(): boolean {
  return onlineDatabase.isConfigured()
}

// ============================================
// 数据库实例获取
// ============================================

/** 获取当前模式对应的数据库操作接口 */
export function getDB(): DatabaseInterface & {
  uploadFile: (file: File, storeId: string, userId: string, type: MediaType) => Promise<FileUploadResult>
} {
  if (currentMode === 'online' && onlineDatabase.isConfigured()) {
    return onlineDatabase
  }
  return localDatabase
}

/** 判断当前是否使用在线数据库 */
export function isOnlineMode(): boolean {
  return currentMode === 'online' && onlineDatabase.isConfigured()
}

/** 判断当前是否使用本地数据库 */
export function isLocalMode(): boolean {
  return currentMode === 'local' || !onlineDatabase.isConfigured()
}

// ============================================
// 便捷导出：直接可用的 CRUD 方法
// 内部自动路由到 local/online 实现
// ============================================

/** 创建用户 */
export function createUser(user: DBUser): Promise<DBUser> {
  return getDB().createUser(user)
}

/** 获取用户 */
export function getUser(id: string): Promise<DBUser | undefined> {
  return getDB().getUser(id)
}

/** 按邮箱获取用户 */
export function getUserByEmail(email: string): Promise<DBUser | undefined> {
  return getDB().getUserByEmail(email)
}

/** 更新用户 */
export function updateUser(id: string, data: Partial<DBUser>): Promise<DBUser> {
  return getDB().updateUser(id, data)
}

/** 创建店铺 */
export function createStore(store: DBStore): Promise<DBStore> {
  return getDB().createStore(store)
}

/** 获取用户的所有店铺 */
export function getStores(userId: string): Promise<DBStore[]> {
  return getDB().getStores(userId)
}

/** 获取单个店铺 */
export function getStore(id: string): Promise<DBStore | undefined> {
  return getDB().getStore(id)
}

/** 更新店铺 */
export function updateStore(id: string, data: Partial<DBStore>): Promise<DBStore> {
  return getDB().updateStore(id, data)
}

/** 删除店铺 */
export function deleteStore(id: string): Promise<void> {
  return getDB().deleteStore(id)
}

/** 创建诊断记录 */
export function createDiagnosis(diag: DBDiagnosis): Promise<DBDiagnosis> {
  return getDB().createDiagnosis(diag)
}

/** 获取诊断记录列表 */
export function getDiagnoses(userId: string, storeId?: string): Promise<DBDiagnosis[]> {
  return getDB().getDiagnoses(userId, storeId)
}

/** 获取单条诊断记录 */
export function getDiagnosis(id: string): Promise<DBDiagnosis | undefined> {
  return getDB().getDiagnosis(id)
}

/** 更新诊断记录 */
export function updateDiagnosis(id: string, data: Partial<DBDiagnosis>): Promise<DBDiagnosis> {
  return getDB().updateDiagnosis(id, data)
}

/** 保存媒体记录 */
export function saveMedia(media: DBMedia): Promise<DBMedia> {
  return getDB().saveMedia(media)
}

/** 获取媒体列表 */
export function getMedias(storeId: string, type?: MediaType): Promise<DBMedia[]> {
  return getDB().getMedias(storeId, type)
}

/** 获取单个媒体 */
export function getMedia(id: string): Promise<DBMedia | undefined> {
  return getDB().getMedia(id)
}

/** 删除媒体 */
export function deleteMedia(id: string): Promise<void> {
  return getDB().deleteMedia(id)
}

/** 上传文件 */
export function uploadFile(
  file: File,
  storeId: string,
  userId: string,
  type: MediaType
): Promise<FileUploadResult> {
  return getDB().uploadFile(file, storeId, userId, type)
}

// ============================================
// 类型与常量导出
// ============================================

export type {
  DBUser,
  DBStore,
  DBDiagnosis,
  DBMedia,
  DBMode,
  MediaType,
  FileUploadResult,
  DatabaseInterface,
  BusinessType,
  StoreType,
  OperationMode,
  DiagnosisModule,
} from './types'

export {
  BUSINESS_TYPE_LABELS,
  STORE_TYPE_LABELS,
  OPERATION_MODE_LABELS,
} from './types'
