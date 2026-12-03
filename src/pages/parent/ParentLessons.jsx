import { useOutletContext } from 'react-router-dom'
import Calendar from '../../components/Calendar.jsx'
import { Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import { attendance } from '../../lib/selectors.js'

export default function ParentLessons() {
  const { kid: k } = useOutletContext()
  const { db } = useStore()
  const g = db.groups.find((x) => x.n === k.grp)
  const days = k.mk[24] ? ['Чт, 26 нояб', 'Вт, 1 дек', 'Чт, 3 дек', 'Вт, 8 дек'] : ['Сегодня, 24 нояб', 'Чт, 26 нояб', 'Вт, 1 дек', 'Чт, 3 дек']

  return (
    <Page title="Занятия" sub={g ? `${k.n} · ${g.n} · ${g.t}` : k.n}>
      <div className="grid6">
        <article className="glass c s3">
          <h3>Ближайшие занятия</h3>
          {!g && <p className="muted">Группа ещё не назначена.</p>}
          {g && days.map((d) => (
            <div className="li" key={d}><div className="t"><b>{d} · {g.tm}</b><small>Юнусабад, {g.rm}</small></div></div>
          ))}
        </article>
        <article className="glass c s3"><h3>Посещаемость · ноябрь · {attendance(k)}%</h3><Calendar marks={k.mk} /></article>
      </div>
    </Page>
  )
}
