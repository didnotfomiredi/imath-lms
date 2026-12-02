import { Avatar, Chip, Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'

const STATUSES = ['Новая', 'Связались', 'Записан']
const TONE = { Новая: 'warn', Связались: 'blue', Записан: 'ok' }

export default function AdminRequests() {
  const { db, update } = useStore()
  const toast = useToast()

  const copy = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone)
      toast(`Скопировано: ${phone}`)
    } catch {
      toast(`Не удалось скопировать: ${phone}`)
    }
  }

  const setStatus = (id, s) => {
    update((d) => {
      d.requests.find((r) => r.id === id).s = s
    })
    toast('Статус заявки обновлён')
  }

  return (
    <Page title="Заявки с сайта" sub="Заявки на бесплатную консультацию в ваш филиал.">
      <div className="glass c">
        {db.requests.length === 0 && <p className="muted">Заявок пока нет.</p>}
        {db.requests.map((r) => (
          <div className="li" key={r.id}>
            <Avatar name={r.n} />
            <div className="t"><b>{r.n}</b><small>{r.c} · {r.a} лет · {r.w}</small><small>{r.p}</small></div>
            <button type="button" className="btn" onClick={() => copy(r.p)}>Копировать номер</button>
            <Chip tone={TONE[r.s]}>{r.s}</Chip>
            <select value={r.s} onChange={(e) => setStatus(r.id, e.target.value)} aria-label="Статус">
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </div>
    </Page>
  )
}
