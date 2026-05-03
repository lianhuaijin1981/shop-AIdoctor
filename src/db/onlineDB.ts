// ============================================
// Supabase Online Implementation (Stubs)
// ============================================

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type {
  DBUser,
  DBStore,
  DBDiagnosis,
  DBMedia,
  MediaType,
  FileUploadResult,
  DatabaseInterface,
} from './types'

// ============================================
// Supabase 客户端配置
// ============================================

let supabase: SupabaseClient | null = null

/** 初始化 Supabase 客户端 */
function initSupabase(): SupabaseClient {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

  if (!url || !key) {
    throw new Error('在线模式需要配置Supabase：请在环境变量中设置 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY')
  }

  if (!supabase) {
    supabase = createClient(url, key, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
      },
    })
  }

  return supabase
}

/** 检查 Supabase 是否已配置 */
function isSupabaseConfigured(): boolean {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  return !!url && !!key
}

/** 确保 Supabase 已初始化 */
function ensureSupabase(): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new Error('在线模式需要配置Supabase：请在设置中配置 Supabase URL 和匿名密钥')
  }
  return initSupabase()
}

// ============================================
// 用户 CRUD (Online)
// ============================================

async function createUser(user: DBUser): Promise<DBUser> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('users').insert(user).select().single()
  // if (error) throw error
  // return data as DBUser
  console.log('[OnlineDB] createUser (stub):', user)
  throw new Error('在线模式需要配置Supabase')
}

async function getUser(id: string): Promise<DBUser | undefined> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('users').select('*').eq('id', id).single()
  // if (error) return undefined
  // return data as DBUser
  console.log('[OnlineDB] getUser (stub):', id)
  throw new Error('在线模式需要配置Supabase')
}

async function getUserByEmail(email: string): Promise<DBUser | undefined> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('users').select('*').eq('email', email).single()
  // if (error) return undefined
  // return data as DBUser
  console.log('[OnlineDB] getUserByEmail (stub):', email)
  throw new Error('在线模式需要配置Supabase')
}

async function updateUser(id: string, data: Partial<DBUser>): Promise<DBUser> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data: result, error } = await sb.from('users').update(data).eq('id', id).select().single()
  // if (error) throw error
  // return result as DBUser
  console.log('[OnlineDB] updateUser (stub):', id, data)
  throw new Error('在线模式需要配置Supabase')
}

// ============================================
// 店铺 CRUD (Online)
// ============================================

async function createStore(store: DBStore): Promise<DBStore> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('stores').insert(store).select().single()
  // if (error) throw error
  // return data as DBStore
  console.log('[OnlineDB] createStore (stub):', store)
  throw new Error('在线模式需要配置Supabase')
}

async function getStores(userId: string): Promise<DBStore[]> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('stores').select('*').eq('user_id', userId).order('updated_at', { ascending: false })
  // if (error) throw error
  // return (data || []) as DBStore[]
  console.log('[OnlineDB] getStores (stub):', userId)
  throw new Error('在线模式需要配置Supabase')
}

async function getStore(id: string): Promise<DBStore | undefined> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('stores').select('*').eq('id', id).single()
  // if (error) return undefined
  // return data as DBStore
  console.log('[OnlineDB] getStore (stub):', id)
  throw new Error('在线模式需要配置Supabase')
}

async function updateStore(id: string, data: Partial<DBStore>): Promise<DBStore> {
  void ensureSupabase(); // _sb
  const updateData = { ...data, updatedAt: new Date().toISOString() }
  // TODO: 接入实际 Supabase 调用
  // const { data: result, error } = await sb.from('stores').update(updateData).eq('id', id).select().single()
  // if (error) throw error
  // return result as DBStore
  console.log('[OnlineDB] updateStore (stub):', id, updateData)
  throw new Error('在线模式需要配置Supabase')
}

async function deleteStore(id: string): Promise<void> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用（级联删除由数据库外键处理）
  // const { error } = await sb.from('stores').delete().eq('id', id)
  // if (error) throw error
  console.log('[OnlineDB] deleteStore (stub):', id)
  throw new Error('在线模式需要配置Supabase')
}

// ============================================
// 诊断记录 CRUD (Online)
// ============================================

async function createDiagnosis(diag: DBDiagnosis): Promise<DBDiagnosis> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('diagnoses').insert(diag).select().single()
  // if (error) throw error
  // return data as DBDiagnosis
  console.log('[OnlineDB] createDiagnosis (stub):', diag)
  throw new Error('在线模式需要配置Supabase')
}

async function getDiagnoses(
  userId: string,
  storeId?: string
): Promise<DBDiagnosis[]> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // let query = sb.from('diagnoses').select('*').eq('user_id', userId)
  // if (storeId) query = query.eq('store_id', storeId)
  // const { data, error } = await query.order('created_at', { ascending: false })
  // if (error) throw error
  // return (data || []) as DBDiagnosis[]
  console.log('[OnlineDB] getDiagnoses (stub):', userId, storeId)
  throw new Error('在线模式需要配置Supabase')
}

async function getDiagnosis(id: string): Promise<DBDiagnosis | undefined> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('diagnoses').select('*').eq('id', id).single()
  // if (error) return undefined
  // return data as DBDiagnosis
  console.log('[OnlineDB] getDiagnosis (stub):', id)
  throw new Error('在线模式需要配置Supabase')
}

async function updateDiagnosis(
  id: string,
  data: Partial<DBDiagnosis>
): Promise<DBDiagnosis> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data: result, error } = await sb.from('diagnoses').update(data).eq('id', id).select().single()
  // if (error) throw error
  // return result as DBDiagnosis
  console.log('[OnlineDB] updateDiagnosis (stub):', id, data)
  throw new Error('在线模式需要配置Supabase')
}

// ============================================
// 媒体文件 CRUD (Online)
// ============================================

async function saveMedia(media: DBMedia): Promise<DBMedia> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('media').insert(media).select().single()
  // if (error) throw error
  // return data as DBMedia
  console.log('[OnlineDB] saveMedia (stub):', media)
  throw new Error('在线模式需要配置Supabase')
}

async function getMedias(
  storeId: string,
  type?: MediaType
): Promise<DBMedia[]> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // let query = sb.from('media').select('*').eq('store_id', storeId)
  // if (type) query = query.eq('type', type)
  // const { data, error } = await query.order('created_at', { ascending: false })
  // if (error) throw error
  // return (data || []) as DBMedia[]
  console.log('[OnlineDB] getMedias (stub):', storeId, type)
  throw new Error('在线模式需要配置Supabase')
}

async function getMedia(id: string): Promise<DBMedia | undefined> {
  void ensureSupabase(); // _sb
  // TODO: 接入实际 Supabase 调用
  // const { data, error } = await sb.from('media').select('*').eq('id', id).single()
  // if (error) return undefined
  // return data as DBMedia
  console.log('[OnlineDB) getMedia (stub):', id)
  throw new Error('在线模式需要配置Supabase')
}

async function deleteMedia(id: string): Promise<void> {
  void ensureSupabase(); // _sb
  // TODO: 先删除 Supabase Storage 中的文件，再删除数据库记录
  // await sb.storage.from('media').remove([`${id}`])
  // const { error } = await sb.from('media').delete().eq('id', id)
  // if (error) throw error
  console.log('[OnlineDB] deleteMedia (stub):', id)
  throw new Error('在线模式需要配置Supabase')
}

// ============================================
// 文件上传 (Online — Supabase Storage)
// ============================================

async function uploadFile(
  file: File,
  storeId: string,
  _userId: string,
  type: MediaType
): Promise<FileUploadResult> {
  void ensureSupabase(); // _sb
  const id = crypto.randomUUID()
  const path = `${storeId}/${type}/${id}-${file.name}`

  // TODO: 接入实际 Supabase Storage 上传
  // const { error: uploadError } = await sb.storage.from('media').upload(path, file, {
  //   contentType: file.type,
  //   upsert: false,
  // })
  // if (uploadError) throw uploadError
  //
  // const { data: urlData } = sb.storage.from('media').getPublicUrl(path)

  console.log('[OnlineDB] uploadFile (stub):', file.name, path)
  throw new Error('在线模式需要配置Supabase')

  // return {
  //   id,
  //   url: urlData.publicUrl,
  //   fileName: file.name,
  //   fileSize: file.size,
  //   mimeType: file.type,
  // }
}

// ============================================
// OnlineDB 统一接口导出
// ============================================

export const onlineDatabase: DatabaseInterface & {
  uploadFile: (file: File, storeId: string, userId: string, type: MediaType) => Promise<FileUploadResult>
  isConfigured: () => boolean
  getClient: () => SupabaseClient | null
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

  // 工具
  isConfigured: isSupabaseConfigured,
  getClient: () => supabase,
}

export { initSupabase, isSupabaseConfigured }
