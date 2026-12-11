import { useCallback, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import Toast from './Toast.jsx'

// 모든 페이지의 공통 틀. 알림은 페이지가 바뀌어도 남아야 해서 state를 여기에 둔다.
export default function Layout() {

  // [상태 변화 ③] 저장·수정·삭제 성공 → toast 변경 → 알림이 떴다가 3초 뒤 사라진다
  // 트리거: 페이지가 요청에 성공한 뒤 showToast('기록을 저장했어요.') 호출 → setToast
  // 다시 그려지는 곳: Layout → Toast가 새 message를 props로 받아 알림을 그린다.
  // 이유: Toast의 useEffect는 message가 바뀌면 실행되어 3초 타이머를 켠다.
  //       시간이 지나면 closeToast → toast가 ''로 바뀜 → 한 번 더 렌더링되어 알림이 사라진다.
  //       state를 Layout에 둔 덕분에, 저장 후 페이지가 바뀌어도 알림이 남아 있다.
  const [toast, setToast] = useState('')
  const closeToast = useCallback(() => setToast(''), [])

  return (
    <>
      <header className="site-header">
        <div className="container">
          <Link className="logo" to="/">변화 노트</Link>
          <nav aria-label="주요 메뉴">
            <NavLink to="/" end>홈</NavLink>
            <NavLink to="/items" end>목록</NavLink>
            <NavLink to="/items/new">새 기록</NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet context={{ showToast: setToast }} />
      </main>
      <Toast message={toast} onClose={closeToast} />
    </>
  )
}
