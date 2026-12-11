import { useState } from 'react'
import { CATEGORIES, validateItem } from '../lib/validateItem.js'
import Button from './Button.jsx'
import ErrorState from './ErrorState.jsx'
import Input from './Input.jsx'
import ItemCard from './ItemCard.jsx'
import OptionGroup from './OptionGroup.jsx'

const EMPTY = { title: '', category: CATEGORIES[0], content: '' }

// 등록·수정이 함께 쓰는 폼. 무엇을 저장할지는 모르고, 값만 onSubmit으로 넘긴다.
export default function ItemForm({ initialValues = EMPTY, submitLabel, cancelTo, onSubmit }) {
  const [values, setValues] = useState({
    title: initialValues.title,
    category: initialValues.category,
    content: initialValues.content,
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  // [상태 변화 ②] 글자 입력 → values 변경 → 입력칸과 미리보기가 바로 바뀐다
  // 트리거: Input의 onChange → change('title', 입력값) → setValues
  // 다시 그려지는 곳: ItemForm → Input은 새 value를, 미리보기 ItemCard는 새 item을 props로 받는다.
  // 이유: 입력칸과 미리보기가 같은 values를 읽는다. state가 ItemForm에 있어 바깥 페이지는 다시 그려지지 않는다.
  //       setErrors로 그 칸의 에러도 지워져서, 빨간 에러 문구가 화면에서 사라진다.
  function change(name, value) {
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined }) // 고치기 시작하면 그 칸의 에러를 지운다
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateItem(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus()
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit({ ...values, title: values.title.trim(), content: values.content.trim() })
    } catch (err) {
      setSubmitError(err)
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Input
        label="무엇을 바꾸고 싶나요? (필수)"
        name="title"
        value={values.title}
        error={errors.title}
        onChange={(event) => change('title', event.target.value)}
      />
      <OptionGroup
        legend="분류"
        name="category"
        options={CATEGORIES}
        value={values.category}
        onChange={(category) => change('category', category)}
      />
      <Input
        label="어떻게 바꿔 볼까요? (필수)"
        name="content"
        multiline
        rows={5}
        value={values.content}
        error={errors.content}
        onChange={(event) => change('content', event.target.value)}
      />

      <section className="preview" aria-label="미리보기">
        <p className="preview-label">미리보기</p>
        <ItemCard item={values} />
      </section>

      {submitError && <ErrorState error={submitError} />}

      <div className="actions">
        <Button type="submit" loading={submitting}>{submitting ? '저장 중…' : submitLabel}</Button>
        <Button variant="secondary" to={cancelTo}>취소</Button>
      </div>
    </form>
  )
}
