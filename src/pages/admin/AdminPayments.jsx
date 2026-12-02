import { useState } from 'react'
import { Chip, Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { PRICE, fmt } from '../../lib/constants.js'
import { payStatus } from '../../lib/selectors.js'

export default function AdminPayments() {
  const { db, update } = useStore()
  const toast = useToast()
  const [student, setStudent] = useState(db.students[0]?.n ?? '')
  const [pack, setPack] = useState('8')
  const [by, setBy] = useState('Click')
  const debtors = db.students.filter((s) => s.l <= 2)

  const accept = (e) => {
    e.preventDefault()
    const lessons = Number(pack)
    update((d) => {
      d.students.find((s) => s.n === student).l += lessons
      d.income += lessons * PRICE
      d.payments.unshift({ d: '24 ноя', n: student, lessons, sum: lessons * PRICE, by })
    })
    toast(`Оплата принята: ${student}, +${lessons} ур.`)
  }

  return (
    <Page title="Оплата">
      <div className="grid6">
        <form className="glass c s3 frm2" onSubmit={accept}>
          <h3 className="wide">Принять оплату</h3>
          <label className="wide">Ученик
            <select value={student} onChange={(e) => setStudent(e.target.value)}>{db.students.map((s) => <option key={s.n}>{s.n}</option>)}</select>
          </label>
          <label>Пакет
            <select value={pack} onChange={(e) => setPack(e.target.value)}>
              <option value="1">1 урок</option><option value="4">4 урока</option><option value="8">8 уроков</option><option value="12">12 уроков</option>
            </select>
          </label>
          <label>Способ
            <select value={by} onChange={(e) => setBy(e.target.value)}><option>Click</option><option>Payme</option><option>Наличные</option><option>Перевод</option></select>
          </label>
          <p className="muted wide">Сумма: <b className="ink">{fmt(Number(pack) * PRICE)}</b> сум (150 000 за урок)</p>
          <div className="wide"><button className="btn main" type="submit">Принять оплату</button></div>
        </form>
        <article className="glass c s3">
          <h3>Кто должен оплатить</h3>
          {debtors.length === 0 && <p className="muted">Все оплатили.</p>}
          {debtors.map((s) => {
            const p = payStatus(s)
            return (
              <div className="li" key={s.n}>
                <div className="t"><b>{s.n}</b><small>родитель: {s.par} · {db.phones[s.par] ?? '—'}</small></div>
                <Chip tone={p.tone}>Уроков: {s.l}</Chip>
              </div>
            )
          })}
        </article>
        <article className="glass c s6">
          <h3>История платежей</h3>
          {db.payments.map((p, i) => (
            <div className="li" key={i}>
              <div className="t"><b>{p.n}</b><small>{p.d} · {p.lessons} ур. · {p.by}</small></div>
              <b>{fmt(p.sum)} сум</b><Chip tone="ok">Оплачено</Chip>
            </div>
          ))}
        </article>
      </div>
    </Page>
  )
}
