import { useNavigate, useOutletContext, useParams } from 'react-router'
import ErrorState from '../components/ErrorState.jsx'
import ItemForm from '../components/ItemForm.jsx'
import Loading from '../components/Loading.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useItemDetail } from '../hooks/useItemDetail.js'
import { updateItem } from '../lib/items.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function ItemEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useOutletContext()
  const { item, loading, error, reload } = useItemDetail(id)

  async function handleSubmit(values) {
    await updateItem(id, values)
    showToast('기록을 수정했어요.')
    navigate(`/items/${id}`, { replace: true })
  }

  if (loading) return <Loading />
  if (error) return <ErrorState error={error} onRetry={reload} />
  if (!item) return <NotFoundPage />

  return (
    <>
      <PageHeader title="기록 수정" />
      <ItemForm initialValues={item} submitLabel="수정 저장" cancelTo={`/items/${id}`} onSubmit={handleSubmit} />
    </>
  )
}
