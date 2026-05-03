// ============================================
// IndexedDB Implementation using Dexie
// ============================================

import Dexie from 'dexie'
import type {
  DBUser,
  DBStore,
  DBDiagnosis,
  DBMedia,
  MediaType,
  FileUploadResult,
  DatabaseInterface,
} from './types'

// --- File Record stored in IndexedDB (raw bytes via blob URL approach) ---
interface FileRecord {
  id: string
  blob: Blob
  fileName: string
  mimeType: string
  fileSize: number
  storeId: string
  userId: string
  type: MediaType
  createdAt: string
}

class LocalDatabase extends Dexie {
  users!: Dexie.Table<DBUser, string>
  stores!: Dexie.Table<DBStore, string>
  diagnoses!: Dexie.Table<DBDiagnosis, string>
  media!: Dexie.Table<DBMedia, string>
  files!: Dexie.Table<FileRecord, string>

  constructor() {
    super('AIStoreDiagnosis')
    this.version(1).stores({
      users: 'id, email',
      stores: 'id, userId, [userId+name]',
      diagnoses: 'id, storeId, userId, module, createdAt',
      media: 'id, diagnosisId, storeId, userId, type, createdAt',
      files: 'id, storeId, userId, type, createdAt',
    })
  }
}

// 创建单例
const localDB = new LocalDatabase()

// ============================================
// 用户 CRUD
// ============================================

async function createUser(user: DBUser): Promise<DBUser> {
  try {
    await localDB.users.add(user)
    return user
  } catch (err) {
    console.error('[LocalDB] 创建用户失败:', err)
    throw new Error('创建用户失败')
  }
}

async function getUser(id: string): Promise<DBUser | undefined> {
  try {
    return await localDB.users.get(id)
  } catch (err) {
    console.error('[LocalDB] 获取用户失败:', err)
    throw new Error('获取用户失败')
  }
}

async function getUserByEmail(email: string): Promise<DBUser | undefined> {
  try {
    return await localDB.users.where('email').equals(email).first()
  } catch (err) {
    console.error('[LocalDB] 按邮箱查询用户失败:', err)
    throw new Error('查询用户失败')
  }
}

async function updateUser(id: string, data: Partial<DBUser>): Promise<DBUser> {
  try {
    await localDB.users.update(id, data)
    const updated = await localDB.users.get(id)
    if (!updated) throw new Error('用户不存在')
    return updated
  } catch (err) {
    console.error('[LocalDB] 更新用户失败:', err)
    throw new Error('更新用户失败')
  }
}

// ============================================
// 店铺 CRUD
// ============================================

async function createStore(store: DBStore): Promise<DBStore> {
  try {
    await localDB.stores.add(store)
    return store
  } catch (err) {
    console.error('[LocalDB] 创建店铺失败:', err)
    throw new Error('创建店铺失败')
  }
}

async function getStores(userId: string): Promise<DBStore[]> {
  try {
    return await localDB.stores.where('userId').equals(userId).sortBy('updatedAt')
  } catch (err) {
    console.error('[LocalDB] 获取店铺列表失败:', err)
    throw new Error('获取店铺列表失败')
  }
}

async function getStore(id: string): Promise<DBStore | undefined> {
  try {
    return await localDB.stores.get(id)
  } catch (err) {
    console.error('[LocalDB] 获取店铺失败:', err)
    throw new Error('获取店铺失败')
  }
}

async function updateStore(id: string, data: Partial<DBStore>): Promise<DBStore> {
  try {
    const updateData = { ...data, updatedAt: new Date().toISOString() }
    await localDB.stores.update(id, updateData)
    const updated = await localDB.stores.get(id)
    if (!updated) throw new Error('店铺不存在')
    return updated
  } catch (err) {
    console.error('[LocalDB] 更新店铺失败:', err)
    throw new Error('更新店铺失败')
  }
}

async function deleteStore(id: string): Promise<void> {
  try {
    // 级联删除该店铺的诊断记录和媒体文件
    await localDB.transaction('rw', localDB.stores, localDB.diagnoses, localDB.media, localDB.files, async () => {
      const medias = await localDB.media.where('storeId').equals(id).toArray()
      for (const m of medias) {
        if (m.id) await localDB.files.delete(m.id)
      }
      await localDB.media.where('storeId').equals(id).delete()
      await localDB.diagnoses.where('storeId').equals(id).delete()
      await localDB.stores.delete(id)
    })
  } catch (err) {
    console.error('[LocalDB] 删除店铺失败:', err)
    throw new Error('删除店铺失败')
  }
}

// ============================================
// 诊断记录 CRUD
// ============================================

async function createDiagnosis(diag: DBDiagnosis): Promise<DBDiagnosis> {
  try {
    await localDB.diagnoses.add(diag)
    return diag
  } catch (err) {
    console.error('[LocalDB] 创建诊断记录失败:', err)
    throw new Error('创建诊断记录失败')
  }
}

async function getDiagnoses(
  userId: string,
  storeId?: string
): Promise<DBDiagnosis[]> {
  try {
    let collection = localDB.diagnoses.where('userId').equals(userId)
    if (storeId) {
      collection = localDB.diagnoses
        .where('[storeId+userId]')
        .equals([storeId, userId])
    }
    return await collection.reverse().sortBy('createdAt')
  } catch (err) {
    console.error('[LocalDB] 获取诊断记录失败:', err)
    throw new Error('获取诊断记录失败')
  }
}

async function getDiagnosis(id: string): Promise<DBDiagnosis | undefined> {
  try {
    return await localDB.diagnoses.get(id)
  } catch (err) {
    console.error('[LocalDB] 获取诊断记录失败:', err)
    throw new Error('获取诊断记录失败')
  }
}

async function updateDiagnosis(
  id: string,
  data: Partial<DBDiagnosis>
): Promise<DBDiagnosis> {
  try {
    await localDB.diagnoses.update(id, data)
    const updated = await localDB.diagnoses.get(id)
    if (!updated) throw new Error('诊断记录不存在')
    return updated
  } catch (err) {
    console.error('[LocalDB] 更新诊断记录失败:', err)
    throw new Error('更新诊断记录失败')
  }
}

// ============================================
// 媒体文件 CRUD
// ============================================

async function saveMedia(media: DBMedia): Promise<DBMedia> {
  try {
    await localDB.media.add(media)
    return media
  } catch (err) {
    console.error('[LocalDB) 保存媒体记录失败:', err)
    throw new Error('保存媒体记录失败')
  }
}

async function getMedias(
  storeId: string,
  type?: MediaType
): Promise<DBMedia[]> {
  try {
    let collection = localDB.media.where('storeId').equals(storeId)
    if (type) {
      collection = localDB.media
        .where('[storeId+type]')
        .equals([storeId, type])
    }
    return await collection.reverse().sortBy('createdAt')
  } catch (err) {
    console.error('[LocalDB] 获取媒体列表失败:', err)
    throw new Error('获取媒体列表失败')
  }
}

async function getMedia(id: string): Promise<DBMedia | undefined> {
  try {
    return await localDB.media.get(id)
  } catch (err) {
    console.error('[LocalDB] 获取媒体失败:', err)
    throw new Error('获取媒体失败')
  }
}

async function deleteMedia(id: string): Promise<void> {
  try {
    await localDB.transaction('rw', localDB.media, localDB.files, async () => {
      await localDB.files.delete(id)
      await localDB.media.delete(id)
    })
  } catch (err) {
    console.error('[LocalDB] 删除媒体失败:', err)
    throw new Error('删除媒体失败')
  }
}

// ============================================
// 文件上传 — 保存到 IndexedDB 并创建 Blob URL
// ============================================

/**
 * 将文件保存到 IndexedDB 的 files 表，并返回可访问的 Blob URL。
 * Blob URL 在页面刷新后会失效，下次读取时需要通过 getMediaFile 重新创建。
 */
async function uploadFile(
  file: File,
  storeId: string,
  userId: string,
  type: MediaType
): Promise<FileUploadResult> {
  try {
    const id = crypto.randomUUID()
    const now = new Date().toISOString()

    const fileRecord: FileRecord = {
      id,
      blob: file,
      fileName: file.name,
      mimeType: file.type,
      fileSize: file.size,
      storeId,
      userId,
      type,
      createdAt: now,
    }

    await localDB.files.add(fileRecord)

    const url = URL.createObjectURL(file)

    return {
      id,
      url,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
    }
  } catch (err) {
    console.error('[LocalDB] 上传文件失败:', err)
    throw new Error('上传文件失败')
  }
}

/**
 * 根据媒体ID获取文件并重新创建 Blob URL。
 * 用于页面刷新后恢复对已保存文件的访问。
 */
async function getMediaFile(id: string): Promise<string | undefined> {
  try {
    const record = await localDB.files.get(id)
    if (!record) return undefined
    return URL.createObjectURL(record.blob)
  } catch (err) {
    console.error('[LocalDB] 获取媒体文件失败:', err)
    return undefined
  }
}

// ============================================
// 清理操作
// ============================================

/** 清除所有本地数据（用于退出登录或重置） */
async function clearAllData(): Promise<void> {
  try {
    await localDB.delete()
    // 重建数据库
    localDB.open()
  } catch (err) {
    console.error('[LocalDB] 清除数据失败:', err)
    throw new Error('清除数据失败')
  }
}

/** 导出所有数据为 JSON（用于备份或迁移） */
async function exportAllData(userId: string): Promise<{
  user: DBUser | undefined
  stores: DBStore[]
  diagnoses: DBDiagnosis[]
  media: DBMedia[]
}> {
  try {
    const [user, stores, diagnoses, media] = await Promise.all([
      localDB.users.get(userId),
      localDB.stores.where('userId').equals(userId).toArray(),
      localDB.diagnoses.where('userId').equals(userId).toArray(),
      localDB.media.where('userId').equals(userId).toArray(),
    ])
    return { user, stores, diagnoses, media }
  } catch (err) {
    console.error('[LocalDB] 导出数据失败:', err)
    throw new Error('导出数据失败')
  }
}

// ============================================
// LocalDB 统一接口导出
// ============================================

export const localDatabase: DatabaseInterface & {
  uploadFile: (file: File, storeId: string, userId: string, type: MediaType) => Promise<FileUploadResult>
  getMediaFile: (id: string) => Promise<string | undefined>
  clearAllData: () => Promise<void>
  exportAllData: (userId: string) => Promise<{
    user: DBUser | undefined
    stores: DBStore[]
    diagnoses: DBDiagnosis[]
    media: DBMedia[]
  }>
} = {
  // 用户
  createUser,
  getUser,
  getUserByEmail,
  updateUser,

  // 店铺
  createStore,
  getStores,
  getStore,
  updateStore,
  deleteStore,

  // 诊断
  createDiagnosis,
  getDiagnoses,
  getDiagnosis,
  updateDiagnosis,

  // 媒体
  saveMedia,
  getMedias,
  getMedia,
  deleteMedia,

  // 文件
  uploadFile,
  getMediaFile,

  // 工具
  clearAllData,
  exportAllData,
}

export { localDB }
