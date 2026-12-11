import { useEffect } from 'react'

// message가 바뀔 때마다 3초 타이머를 새로 시작하고, 끝나면 onClose를 부른다.
export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [message, onClose])

  return <div className="toast-area" role="status">{message && <p className="toast">{message}</p>}</div>
}
