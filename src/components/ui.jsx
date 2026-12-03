import { initials } from '../lib/constants.js'

export function Chip({ tone = '', children }) {
  return <span className={`chip ${tone}`}>{children}</span>
}

export function Bar({ value }) {
  return (
    <div className="bar"><i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>
  )
}

export function Avatar({ name }) {
  return <div className="av sm">{initials(name)}</div>
}

export function Page({ title, sub, children }) {
  return (
    <>
      <h1>{title}</h1>
      {sub && <p className="sub">{sub}</p>}
      {children}
    </>
  )
}
