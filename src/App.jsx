import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ItemCreatePage from './pages/ItemCreatePage.jsx'
import ItemDetailPage from './pages/ItemDetailPage.jsx'
import ItemEditPage from './pages/ItemEditPage.jsx'
import ItemListPage from './pages/ItemListPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// [흐름 1] 라우팅: main.jsx의 BrowserRouter가 현재 주소를 알려 주면, Routes가 맞는 Route 하나를 고른다.
//   예) /items/3 → path="items/:id" → <ItemDetailPage /> (이때 :id 자리의 값이 '3')
//   맞는 주소가 없으면 path="*" → <NotFoundPage />
//   Layout이 먼저 그려지고, 고른 페이지는 Layout의 <Outlet /> 자리에 들어간다.
//   이어지는 흐름 2, 4는 ItemDetailPage.jsx, 흐름 3은 useItemDetail.js에 있다.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="items" element={<ItemListPage />} />
        <Route path="items/new" element={<ItemCreatePage />} />
        <Route path="items/:id" element={<ItemDetailPage />} />
        <Route path="items/:id/edit" element={<ItemEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
