import { useEffect, useState } from 'react'
import { getItem } from '../lib/items.js'

// id에 해당하는 기록 하나를 불러온다. 없는 기록이면 item이 null이다.
export function useItemDetail(id) {
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  // [흐름 3] 첫 렌더링(loading=true)이 화면에 나온 뒤 useEffect가 실행되어 서버에 요청한다.
  //   응답이 오면 setItem, setLoading(false)로 state가 바뀌고 → 이 훅을 쓰는 페이지가 다시 렌더링된다.
  useEffect(() => {
    let ignore = false // id가 바뀐 뒤 늦게 도착한 이전 응답을 버린다

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await getItem(id)
        if (!ignore) setItem(data)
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
  }, [id, reloadCount]) // 주소의 id가 바뀌면 다시 불러온다

  return { item, loading, error, reload: () => setReloadCount((count) => count + 1) }
}
