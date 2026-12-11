import { useState } from 'react'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import ItemList from '../components/ItemList.jsx'
import Loading from '../components/Loading.jsx'
import OptionGroup from '../components/OptionGroup.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useItems } from '../hooks/useItems.js'
import { CATEGORIES } from '../lib/validateItem.js'

const ALL = '전체'

export default function ItemListPage() {
  const { items, loading, error, reload } = useItems()

  // [상태 변화 ①] 필터 클릭 → filter 변경 → 목록이 걸러진다
  // 트리거: OptionGroup의 버튼 클릭 → onChange={setFilter}
  // 다시 그려지는 곳: ItemListPage → visibleItems를 다시 계산 → ItemList가 새 items를 props로 받는다.
  // 이유: filter가 이 컴포넌트의 state라서, 바뀌면 이 컴포넌트와 그 자식이 다시 렌더링된다.
  //       useItems의 useEffect는 의존성(reloadCount)이 그대로라 다시 실행되지 않는다. 즉 서버 요청은 없다.
  const [filter, setFilter] = useState(ALL)

  // 걸러진 목록은 items와 filter로 계산할 수 있으니 state로 따로 두지 않는다.
  const visibleItems = filter === ALL ? items : items.filter((item) => item.category === filter)

  let body
  if (loading) body = <Loading />
  else if (error) body = <ErrorState error={error} onRetry={reload} />
  else if (items.length === 0) {
    body = (
      <EmptyState title="아직 기록이 없어요." description="바꾸고 싶은 것을 하나 적어 보세요.">
        <Button to="/items/new">첫 기록 쓰기</Button>
      </EmptyState>
    )
  } else {
    body = (
      <>
        <OptionGroup
          legend="분류로 보기"
          name="filter"
          options={[ALL, ...CATEGORIES]}
          value={filter}
          onChange={setFilter}
        />
        {visibleItems.length === 0
          ? <EmptyState title={`'${filter}' 기록이 없어요.`} />
          : <ItemList items={visibleItems} />}
      </>
    )
  }

  return (
    <>
      <PageHeader title="목록">
        <Button to="/items/new">새 기록</Button>
      </PageHeader>
      {body}
    </>
  )
}
