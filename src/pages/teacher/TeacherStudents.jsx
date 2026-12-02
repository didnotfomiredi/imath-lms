import { useState } from 'react'
import { Avatar, Chip, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { attendance, scoreTone, teacherGroups } from '../../lib/selectors.js'

const ICON = { p: '✓', a: '✕', e: '●' }

function History({ marks }) {
  const days = Object.keys(marks).map(Number).sort((a, b) => a - b).slice(-8)
  return (
    <div className="hist">
      {days.map((d) => (
        <i key={d} className={marks[d]}>{ICON[marks[d]]}</i>
      ))}
    </div>
  )
}

export default function TeacherStudents() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const toast = useToast()
  const [name, setName] = useState(null)
  const groups = teacherGroups(db, user.name)
  const mine = db.students.filter((s) => groups.some((g) => g.n === s.grp))
  const s = mine.find((x) => x.n === name)

  const unlock = (id) => {
    update((d) => {
      const item = d.students.find((x) => x.n === name).hw.find((a) => a.id === id)
      item.st = 'open'
      item.dd = 3
    })
    toast(`Доступ открыт: ${name}. Ученик увидит задание.`)
  }

  if (s) {
    return (
      <Page title={s.n} sub={`${s.g} · ${s.grp}`}>
        <div className="glass c">
          <div className="row between"><h3>Посещаемость · {attendance(s)}%</h3><button type="button" className="btn" onClick={() => setName(null)}>← Назад</button></div>
          <History marks={s.mk} />
          <h3 className="mt">Задания</h3>
          {s.hw.length === 0 && <p className="muted">Заданий пока нет.</p>}
          {s.hw.map((a) => (
            <div className="li" key={a.id}>
              <div className="t"><b>{a.t}</b><small>{a.k}</small></div>
              <Chip tone={a.st === 'checked' ? 'ok' : a.st === 'locked' ? 'bad' : 'warn'}>
                {a.st === 'checked' ? `Сдано ${a.sc}/50` : a.st === 'locked' ? 'Закрыто 🔒' : 'Не сдано'}
              </Chip>
              {a.st === 'locked' && <button type="button" className="btn" onClick={() => unlock(a.id)}>Открыть доступ</button>}
            </div>
          ))}
          <h3 className="mt">Тесты</h3>
          {s.ts.map((t, i) => (
            <div className="li" key={`${t.n}${i}`}><div className="t"><b>{t.n}</b></div><Chip tone={scoreTone(t.sc)}>{t.sc}%</Chip></div>
          ))}
        </div>
      </Page>
    )
  }

  return (
    <Page title="Ученики" sub="Все ученики ваших групп. Нажмите на ученика, чтобы увидеть всё о нём.">
      <div className="glass c">
        {mine.map((x) => {
          const done = x.hw.filter((a) => a.st === 'checked').length
          return (
            <div className="li" key={x.n}>
              <Avatar name={x.n} />
              <div className="t"><b>{x.n}</b><small>{x.g} · {x.grp}</small></div>
              <History marks={x.mk} />
              <Chip tone={done === x.hw.length ? 'ok' : 'warn'}>Задания {done}/{x.hw.length}</Chip>
              {x.hw.some((a) => a.st === 'locked') && <Chip tone="bad">🔒</Chip>}
              <button type="button" className="btn" onClick={() => setName(x.n)}>Открыть</button>
            </div>
          )
        })}
      </div>
    </Page>
  )
}
