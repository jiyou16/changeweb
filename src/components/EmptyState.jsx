// children에는 다음 행동 버튼을 넣는다.
export default function EmptyState({ title, description, children }) {
  return (
    <div className="state">
      <p className="state-title">{title}</p>
      {description && <p>{description}</p>}
      {children}
    </div>
  )
}
