import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function NotFoundPage() {
  return (
    <>
      <PageHeader title="페이지를 찾을 수 없어요" />
      <EmptyState title="주소가 잘못되었거나 사라진 페이지예요.">
        <Button to="/">홈으로</Button>
      </EmptyState>
    </>
  )
}
