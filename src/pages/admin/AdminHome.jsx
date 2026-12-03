import { Avatar, Chip, Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import useRequests from '../../hooks/useRequests.js'
import { fmt } from '../../lib/constants.js'

export default function AdminHome() {
  const { db } = useStore()
  const { items } = useRequests()
  const parents = new Set(db.students.map((s) => s.par).filter(Boolean)).size
  const fresh = items.filter((r) => r.s === 'Новая').length
  const expired = db.students.filter((s) => s.l === 0)
  const cards = [
    ['Учеников в филиале', db.students.length, `активных: ${db.students.filter((s) => s.l > 0).length}`],
    ['Групп', db.groups.length, 'в расписании'],
    ['Преподавателей', db.teachers.length, ''],
    ['Родителей', parents, 'в системе'],
    ['Новые заявки', fresh, 'ждут звонка'],
    ['Доход за ноябрь', fmt(db.income), 'сум'],
  ]

  return (
    <Page title="Обзор" sub="Вы управляете филиалом «Юнусабад», ул. Амира Темура, 12">
      <div className="grid6">
        {cards.map(([title, value, note]) => (
          <article className="glass c s2" key={title}>
            <h3>{title}</h3>
            <div className="big">{value}</div>
            <p className="muted">{note}</p>
          </article>
        ))}
        <article className="glass c s6">
          <h3>Закончилась оплата</h3>
          {expired.length === 0 && <p className="muted">У всех есть оплаченные уроки.</p>}
          {expired.map((s) => (
            <div className="li" key={s.n}>
              <Avatar name={s.n} />
              <div className="t"><b>{s.n}</b><small>{s.g} · родитель: {s.par}</small></div>
              <Chip tone="bad">0 уроков</Chip>
            </div>
          ))}
        </article>
      </div>
    </Page>
  )
}
