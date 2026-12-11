import assert from 'node:assert/strict'
import test from 'node:test'
import { errorMessage } from './errorMessage.js'
import { validateItem } from './validateItem.js'

test('validateItem: 빈 값·공백·글자 수를 거른다', () => {
  assert.deepEqual(validateItem({ title: '제목', content: '내용' }), {})
  assert.deepEqual(Object.keys(validateItem({ title: ' ', content: '' })), ['title', 'content'])
  assert.deepEqual(validateItem({ title: 'a'.repeat(50), content: 'a'.repeat(500) }), {})
  assert.deepEqual(Object.keys(validateItem({ title: 'a'.repeat(51), content: 'a'.repeat(501) })), ['title', 'content'])
})

test('errorMessage: 원인별로 다른 문장을 준다', () => {
  assert.match(errorMessage({ message: 'TypeError: Failed to fetch' }), /연결/)
  assert.match(errorMessage({ code: '42501', message: 'permission denied' }), /권한/)
  assert.match(errorMessage({ message: 'Invalid API key' }), /권한/)
  assert.match(errorMessage({ code: 'PGRST116' }), /삭제/)
  assert.match(errorMessage({ code: 'XX000', message: 'boom' }), /다시 시도/)
})
