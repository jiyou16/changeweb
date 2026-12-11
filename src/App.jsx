import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ItemCreatePage from './pages/ItemCreatePage.jsx'
import ItemDetailPage from './pages/ItemDetailPage.jsx'
import ItemEditPage from './pages/ItemEditPage.jsx'
import ItemListPage from './pages/ItemListPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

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
