// 페이지 제목 줄. 브라우저 탭 제목도 함께 바꾼다. children에는 오른쪽 버튼을 넣는다.
export default function PageHeader({ title, children }) {
  return (
    <div className="page-header">
      <title>{`${title} | 변화 노트`}</title>
      <h1>{title}</h1>
      {children && <div className="actions">{children}</div>}
    </div>
  )
}
