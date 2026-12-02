import { useOutletContext } from 'react-router-dom'
import Calendar from '../../components/Calendar.jsx'
import { Bar, Chip, Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import { attendance, payStatus } from '../../lib/selectors.js'

function alertsFor(s) {
  const list = []
  if (s.l <= 2) list.push({ tone: 'warn', text: `Осталось уроков: ${s.l}. Пора оплатить.` })
  s.hw.forEach((a) => {
    if (a.st === 'locked') list.push({ tone: 'bad', text: `Задание «${a.t}» закрыто. Попросите учителя открыть доступ.` })
    if (a.st === 'open') list.push({ tone: 'warn', text: `Не сдано: ${a.t} (${a.k.toLowerCase()}), осталось ${a.dd} дн.` })
  })
  Object.entries(s.mk).forEach(([d, m]) => {
    if (m === 'a') list.push({ tone: 'blue', text: `Пропуск занятия ${d} ноября` })
  })
  return list
}

export default function ParentHome() {
  const { kid: k } = useOutletContext()
  const { db } = useStore()
  const g = db.groups.find((x) => x.n === k.grp)
  const done = k.hw.filter((a) => a.st === 'checked').length
  const last = k.ts[0]
  const pay = payStatus(k)
  const alerts = alertsFor(k)

  return (
    <Page title="Обзор" sub={`${k.n}, ${k.g}${g ? ` · ${g.n}` : ''}`}>
      <div className="grid6">
        <article className="glass c s2"><h3>Посещаемость</h3><div className="big">{attendance(k)}<small>%</small></div><Bar value={attendance(k)} /><p className="muted">за ноябрь</p></article>
        <article className="glass c s2"><h3>Последний тест</h3><div className="big">{last ? last.sc : '—'}<small>%</small></div><Bar value={last ? last.sc : 0} /><p className="muted">{last?.n}</p></article>
        <article className="glass c s2"><h3>Домашки сданы</h3><div className="big">{done} <small>из {k.hw.length}</small></div><Bar value={k.hw.length ? (done / k.hw.length) * 100 : 0} /></article>
        <article className="glass c s3">
          <h3>Следующее занятие</h3>
          <div className="lessonTime">{k.mk[24] ? 'Чт, 26 нояб' : 'Сегодня'} · {g ? g.tm : '—'}</div>
          <p className="muted">{g ? `${g.n} · Юнусабад, ${g.rm}` : 'Группа не назначена'}</p>
        </article>
        <article className="glass c s3">
          <h3>Оплата</h3>
          <div className="big">{k.l} <small>из 8 уроков</small></div>
          <Chip tone={pay.tone}>{k.l <= 2 ? 'Пора оплатить' : 'Всё в порядке'}</Chip>
        </article>
        <article className="glass c s3">
          <h3>Что требует внимания</h3>
          {alerts.length === 0 && <p className="muted">Всё хорошо.</p>}
          {alerts.map((a) => (
            <div className="li" key={a.text}><Chip tone={a.tone}>●</Chip><div className="t">{a.text}</div></div>
          ))}
        </article>
        <article className="glass c s3"><h3>Календарь посещений</h3><Calendar marks={k.mk} /></article>
      </div>
    </Page>
  )
}
