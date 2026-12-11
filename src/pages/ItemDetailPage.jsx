import { useState } from 'react'
import { useNavigate, useOutletContext, useParams } from 'react-router'
import Button from '../components/Button.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useItemDetail } from '../hooks/useItemDetail.js'
import { deleteItem } from '../lib/items.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function ItemDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useOutletContext()
  const { item, loading, error, reload } = useItemDetail(id)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  async function handleDelete() {
    if (!window.confirm('이 기록을 삭제할까요? 되돌릴 수 없어요.')) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteItem(id)
      showToast('기록을 삭제했어요.')
      navigate('/items', { replace: true }) // 뒤로 가기로 지운 글에 돌아오지 않게
    } catch (err) {
      setDeleteError(err)
      setDeleting(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorState error={error} onRetry={reload} />
  if (!item) return <NotFoundPage />

  return (
    <article>
      <PageHeader title={item.title} />
      <p className="meta">
        <span className="tag" data-category={item.category}>{item.category}</span>
        <time dateTime={item.created_at}>{new Date(item.created_at).toLocaleDateString('ko-KR')}</time>
      </p>
      <p className="content">{item.content}</p>

      {deleteError && <ErrorState error={deleteError} />}

      <div className="actions">
        <Button to={`/items/${id}/edit`}>수정</Button>
        <Button variant="danger" loading={deleting} onClick={handleDelete}>삭제</Button>
        <Button variant="secondary" to="/items">목록으로</Button>
      </div>
    </article>
  )
}
