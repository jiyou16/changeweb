// 라벨 + 입력칸 + 에러 메시지 묶음. multiline이면 여러 줄 입력칸이 된다.
export default function Input({ label, name, error, multiline = false, ...rest }) {
  const Field = multiline ? 'textarea' : 'input'
  const errorId = `${name}-error`
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Field
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && <p className="field-error" id={errorId}>{error}</p>}
    </div>
  )
}
