import { useNavigate, useOutletContext } from 'react-router'
import ItemForm from '../components/ItemForm.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { createItem } from '../lib/items.js'

export default function ItemCreatePage() {
  const navigate = useNavigate()
  const { showToast } = useOutletContext()

  async function handleSubmit(values) {
    const created = await createItem(values)
    showToast('기록을 저장했어요.')
    navigate(`/items/${created.id}`, { replace: true })
  }

  return (
    <>
      <PageHeader title="새 기록" />
      <ItemForm submitLabel="저장" cancelTo="/items" onSubmit={handleSubmit} />
    </>
  )
}
