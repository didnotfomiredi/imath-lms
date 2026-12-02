import { Link } from 'react-router-dom'
import Calendar from '../../components/Calendar.jsx'
import { Bar, Chip, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import { attendance, dueText, findStudent, payStatus } from '../../lib/selectors.js'

export default function StudentHome() {
  const { user } = useAuth()
  const { db } = useStore()
  const s = findStudent(db, user.name)
  const g = db.groups.find((x) => x.n === s.grp)
  const open = s.hw.filter((a) => a.st === 'open')
  const last = s.ts[0]
  const pay = payStatus(s)

  return (
    <Page title="Главная">
      <div className="grid6">
        <article className="glass c s2">
          <h3>Осталось уроков</h3>
          <div className="big">{s.l} <small>из 8</small></div>
          <Bar value={(s.l / 8) * 100} />
          <Chip tone={pay.tone}>{pay.text}</Chip>
        </article>
        <article className="glass c s4">
          <h3>Следующее занятие</h3>
          <div className="lessonTime">{s.mk[24] ? 'Чт, 26 нояб' : 'Сегодня'} · {g ? g.tm : '—'}</div>
          <p className="muted">{g ? `${g.n} · Юнусабад, ${g.rm}` : 'Вас ещё не добавили в группу'}</p>
          <p className="muted">Занятие очное, приходите в центр.</p>
        </article>
        <article className="glass c s3">
          <h3>Посещаемость · {attendance(s)}%</h3>
          <Calendar marks={s.mk} />
        </article>
        <div className="s3 stack">
          <article className="glass c">
            <h3>Нужно выполнить</h3>
            {open.length === 0 && <p className="muted">Всё выполнено.</p>}
            {open.map((a) => (
              <div className="li" key={a.id}>
                <div className="t"><b>{a.t}</b><small>{a.k} · {dueText(a)}</small></div>
                <Link className="btn" to={`/student/homework?do=${a.id}`}>Сделать</Link>
              </div>
            ))}
          </article>
          <article className="glass c">
            <h3>Последний тест</h3>
            {last ? (
              <>
                <div className="big">{last.sc}<small>%</small></div>
                <Bar value={last.sc} />
                <p className="muted">{last.n}</p>
              </>
            ) : (
              <p className="muted">Тестов пока нет.</p>
            )}
          </article>
        </div>
      </div>
    </Page>
  )
}
