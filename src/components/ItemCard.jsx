import { Link } from 'react-router'

// to를 주면 제목이 링크가 된다. 폼 미리보기에서는 to 없이 쓴다.
export default function ItemCard({ item, to }) {
  const title = item.title || '제목'
  return (
    <article className="card">
      <span className="tag" data-category={item.category}>{item.category}</span>
      <h2>{to ? <Link to={to}>{title}</Link> : title}</h2>
      <p>{item.content || '내용'}</p>
    </article>
  )
}
