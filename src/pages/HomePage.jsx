import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import ItemList from '../components/ItemList.jsx'
import Loading from '../components/Loading.jsx'
import { useItems } from '../hooks/useItems.js'

export default function HomePage() {
  const { items, loading, error, reload } = useItems()

  return (
    <>
      <title>변화 노트</title>
      <section className="hero">
        <h1>바꾸고 싶은 것 하나,<br />여기에 적어 두세요.</h1>
        <p>작은 변화도 적어 두면 잊지 않고 시작할 수 있어요.</p>
        <div className="actions">
          <Button to="/items/new">새 기록 쓰기</Button>
          <Button variant="secondary" to="/items">목록 보기</Button>
        </div>
      </section>

      <section>
        <h2 className="section-title">최근 기록</h2>
        {loading && <Loading />}
        {error && <ErrorState error={error} onRetry={reload} />}
        {!loading && !error && items.length === 0 && <EmptyState title="아직 기록이 없어요." />}
        {!loading && !error && <ItemList items={items.slice(0, 3)} />}
      </section>
    </>
  )
}
