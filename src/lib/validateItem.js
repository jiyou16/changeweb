export const CATEGORIES = ['생활', '공부', '건강', '기타']
export const TITLE_MAX = 50
export const CONTENT_MAX = 500

// 문제가 있는 필드만 { 필드이름: 메시지 }로 담아 돌려준다. 빈 객체면 통과.
export function validateItem({ title, content }) {
  const errors = {}
  if (!title.trim()) errors.title = '제목을 입력해 주세요.'
  else if (title.trim().length > TITLE_MAX) errors.title = `제목은 ${TITLE_MAX}자까지 쓸 수 있어요.`
  if (!content.trim()) errors.content = '내용을 입력해 주세요.'
  else if (content.trim().length > CONTENT_MAX) errors.content = `내용은 ${CONTENT_MAX}자까지 쓸 수 있어요.`
  return errors
}
