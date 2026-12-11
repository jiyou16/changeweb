import { errorMessage } from '../lib/errorMessage.js'
import Button from './Button.jsx'

// onRetry를 주면 "다시 시도" 버튼이 함께 나온다.
export default function ErrorState({ error, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <p>{errorMessage(error)}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>다시 시도</Button>}
    </div>
  )
}
