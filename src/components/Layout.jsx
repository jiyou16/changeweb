import { useCallback, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import Toast from './Toast.jsx'

// 모든 페이지의 공통 틀. 알림은 페이지가 바뀌어도 남아야 해서 state를 여기에 둔다.
export default function Layout() {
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
