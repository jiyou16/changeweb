import { Link } from 'react-router'

// to를 주면 링크, 아니면 버튼. loading이면 스피너를 보이고 눌리지 않는다.
export default function Button({ variant = 'primary', to, loading = false, children, ...rest }) {
  const className = `button button-${variant}`
  if (to) return <Link className={className} to={to}>{children}</Link>
  return (
    <button type="button" className={className} disabled={loading} {...rest}>
      {loading && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  )
}
