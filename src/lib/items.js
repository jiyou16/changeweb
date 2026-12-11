// items 테이블과 통신하는 함수 모음. 화면(React)은 전혀 모르고, 실패하면 에러를 던진다.
import { supabase } from './supabase.js'

// supabase는 실패해도 예외 대신 { error }를 돌려주므로, try/catch로 다룰 수 있게 바꾼다.
async function run(query) {
  const { data, error } = await query
  if (error) throw error
  return data
}

export function listItems() {
  return run(supabase.from('items').select().order('created_at', { ascending: false }))
}

// 없는 id면 null을 돌려준다.
export async function getItem(id) {
  if (!/^\d{1,18}$/.test(id)) return null // /items/abc 같은 주소
  return run(supabase.from('items').select().eq('id', id).maybeSingle())
}

export function createItem(values) {
  return run(supabase.from('items').insert(values).select().single())
}

export function updateItem(id, values) {
  return run(supabase.from('items').update(values).eq('id', id).select().single())
}

// select().single()이 없으면 권한이 없거나 이미 지워진 글이어도 성공으로 보인다.
export function deleteItem(id) {
  return run(supabase.from('items').delete().eq('id', id).select().single())
}
