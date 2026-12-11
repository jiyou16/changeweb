import { useEffect, useState } from 'react'
import { listItems } from '../lib/items.js'

// 목록을 불러오고 로딩/에러 상태까지 함께 관리한다.
export function useItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let ignore = false // 응답이 오기 전에 화면을 떠났으면 결과를 버린다

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await listItems()
        if (!ignore) setItems(data)
      } catch (err) {
        if (!ignore) setError(err)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [reloadCount]) // 처음 나타날 때 + reload()를 부를 때

  return { items, loading, error, reload: () => setReloadCount((count) => count + 1) }
}
