// 요청 실패 원인을 사용자가 읽을 수 있는 문장으로 바꾼다.
export function errorMessage(error) {
  const { code, message = '' } = error
  if (/fetch|load failed|network/i.test(message)) return '서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.'
  if (code === '42501' || /api key|jwt/i.test(message)) return '이 작업을 할 권한이 없어요.'
  if (code === 'PGRST116') return '이미 삭제되었거나 없는 기록이에요.'
  if (code === 'PGRST205') return 'items 테이블이 없어요. supabase/schema.sql을 먼저 실행해 주세요.'
  return '요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.'
}
