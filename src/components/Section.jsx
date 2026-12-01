import useInView from '../hooks/useInView.js'

export default function Section({ id, title, sub, center = false, children }) {
  const [ref, seen] = useInView()
  return (
    <section id={id} ref={ref} className={`rv${seen ? ' in' : ''}`}>
      {title && <h2 className={center ? 'center' : ''}>{title}</h2>}
      {sub && <p className={`sub${center ? ' center' : ''}`}>{sub}</p>}
      {children}
    </section>
  )
}
