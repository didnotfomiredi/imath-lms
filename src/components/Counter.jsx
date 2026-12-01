import { useEffect, useState } from 'react'
import useApp from '../hooks/useApp.js'
import useInView from '../hooks/useInView.js'

const LOCALES = { ru: 'ru-RU', uz: 'uz-UZ', en: 'en-US' }

export default function Counter({ to, suffix = '' }) {
  const { lang } = useApp()
  const [ref, seen] = useInView()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!seen) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let id = 0
    const tick = (now) => {
      const k = reduce ? 1 : Math.min(1, (now - start) / 1400)
      setValue(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [seen, to])

  return (
    <b ref={ref}>
      {value.toLocaleString(LOCALES[lang])}
      {suffix}
    </b>
  )
}
