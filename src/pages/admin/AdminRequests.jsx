import { useState } from 'react'
import { Avatar, Chip, Page } from '../../components/ui.jsx'
import useRequests from '../../hooks/useRequests.js'
import useToast from '../../toast/useToast.js'

const STATUSES = ['Новая', 'Связались', 'Записан']
const TONE = { Новая: 'warn', Связались: 'blue', Записан: 'ok' }
const when = (iso) =>
  new Date(iso).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export default function AdminRequests() {
  const { items, error, loading, setStatus, remove } = useRequests()
  const toast = useToast()
  const [sure, setSure] = useState(null)

  const copy = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone)
      toast(`Скопировано: ${phone}`)
    } catch {
      toast(`Не удалось скопировать: ${phone}`)
    }
  }

  const changeStatus = async (id, s) => {
    try {
      await setStatus(id, s)
      toast('Статус заявки обновлён')
    } catch {
      toast('Не удалось изменить статус: нет связи с сервером')
    }
  }

  const del = async (id) => {
    if (sure !== id) {
      setSure(id)
      setTimeout(() => setSure(null), 2500)
      return
    }
    try {
      await remove(id)
      toast('Заявка удалена')
    } catch {
      toast('Не удалось удалить: нет связи с сервером')
    }
    setSure(null)
  }

  return (
    <Page title="Заявки с сайта" sub="Заявки на бесплатную консультацию. Приходят с формы на гостевом сайте.">
      <div className="glass c">
        {error && <div className="warnbox">Сервер недоступен. Запустите его: <code>cd server &amp;&amp; npm start</code></div>}
        {loading && <p className="muted">Загрузка…</p>}
        {!loading && !error && items.length === 0 && <p className="muted">Заявок пока нет.</p>}
        {items.map((r) => (
          <div className="li" key={r.id}>
            <Avatar name={r.n} />
            <div className="t">
              <b>{r.n}</b>
              <small>{r.c} · {r.a} лет · {r.b || 'филиал не выбран'} · {when(r.at)}</small>
              <small>{r.p}</small>
            </div>
            <button type="button" className="btn" onClick={() => copy(r.p)}>Копировать номер</button>
            <Chip tone={TONE[r.s]}>{r.s}</Chip>
            <select value={r.s} onChange={(e) => changeStatus(r.id, e.target.value)} aria-label="Статус">
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button type="button" className="x del" aria-label="Удалить заявку" title="Удалить" onClick={() => del(r.id)}>{sure === r.id ? '?' : '✕'}</button>
          </div>
        ))}
      </div>
    </Page>
  )
}
