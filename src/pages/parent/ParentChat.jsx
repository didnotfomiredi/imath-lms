import { useEffect, useRef, useState } from 'react'
import { Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'

const TO = { t: 'Преподаватель', a: 'Администратор' }

export default function ParentChat() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const [to, setTo] = useState('t')
  const [text, setText] = useState('')
  const timer = useRef(null)
  const box = useRef(null)
  const thread = db.chat[user.name]?.[to] ?? []

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [thread.length, to])

  const send = (e) => {
    e.preventDefault()
    const msg = text.trim()
    if (!msg) return
    const who = to
    update((d) => {
      d.chat[user.name] ??= { t: [], a: [] }
      d.chat[user.name][who].push({ from: 'p', text: msg })
    })
    setText('')
    timer.current = setTimeout(() => {
      update((d) => {
        d.chat[user.name][who].push({ from: 'x', text: 'Спасибо за сообщение! Ответим в течение дня (автоответ в макете).' })
      })
    }, 900)
  }

  return (
    <Page title="Связь">
      <div className="seg mb" role="group" aria-label="Кому писать">
        {Object.entries(TO).map(([k, label]) => (
          <button key={k} type="button" aria-pressed={to === k} onClick={() => setTo(k)}>{label}</button>
        ))}
      </div>
      <div className="glass c">
        <div className="msgs" ref={box} aria-live="polite">
          {thread.length === 0 && <p className="muted">Сообщений пока нет.</p>}
          {thread.map((m, i) => (
            <div key={i} className={`m${m.from === 'p' ? ' mine' : ''}`}>
              <small>{m.from === 'p' ? 'Вы' : TO[to]}</small>
              {m.text}
            </div>
          ))}
        </div>
        <form className="row nowrap" onSubmit={send}>
          <input className="grow" value={text} onChange={(e) => setText(e.target.value)} placeholder="Напишите сообщение" aria-label="Сообщение" autoComplete="off" />
          <button className="btn main" type="submit">Отправить</button>
        </form>
      </div>
    </Page>
  )
}
