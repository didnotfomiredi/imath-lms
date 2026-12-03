import { useState } from 'react'
import { Chip, Avatar, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { TODAY } from '../../lib/constants.js'
import { groupStudents, teacherGroups } from '../../lib/selectors.js'

const MARKS = [
  ['p', '✓', 'Пришёл'],
  ['a', '✕', 'Пропустил'],
  ['e', '●', 'По уважительной причине'],
]

export default function TeacherHome() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const toast = useToast()
  const [groupName, setGroupName] = useState(null)
  const [pending, setPending] = useState({})
  const groups = teacherGroups(db, user.name)
  const group = groups.find((g) => g.n === groupName)

  const close = () => {
    setGroupName(null)
    setPending({})
  }

  const save = () => {
    const names = Object.keys(pending)
    if (names.length === 0) {
      toast('Отметьте хотя бы одного ученика')
      return
    }
    let deducted = 0
    update((d) => {
      names.forEach((n) => {
        const s = d.students.find((x) => x.n === n)
        const prev = s.mk[TODAY]
        s.mk[TODAY] = pending[n]
        if (!prev && (pending[n] === 'p' || pending[n] === 'a') && s.l > 0) {
          s.l -= 1
          deducted += 1
        }
      })
    })
    close()
    toast(`Сохранено: ${names.length} уч., списано уроков: ${deducted}`)
  }

  if (group) {
    const students = groupStudents(db, group.n)
    return (
      <Page title={group.n}>
        <div className="glass c">
          <div className="row between">
            <div className="muted">{group.tm} · {group.rm}</div>
            <button type="button" className="btn" onClick={close}>← К группам</button>
          </div>
          {students.map((s) => {
            const mark = pending[s.n] ?? s.mk[TODAY]
            return (
              <div className="li" key={s.n}>
                <Avatar name={s.n} />
                <div className="t"><b>{s.n}</b><small>{s.g} · уроков: {s.l}</small></div>
                <div className="mk" role="group" aria-label="Посещение">
                  {MARKS.map(([code, sign, label]) => (
                    <button
                      key={code}
                      type="button"
                      className={`${code}${mark === code ? ' on' : ''}`}
                      title={label}
                      aria-label={label}
                      onClick={() => setPending((p) => ({ ...p, [s.n]: code }))}
                    >
                      {sign}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
          <div className="row mt">
            <button type="button" className="btn" onClick={() => setPending(Object.fromEntries(students.map((s) => [s.n, 'p'])))}>Все пришли</button>
            <button type="button" className="btn main" onClick={save}>Сохранить отметки</button>
          </div>
          <p className="muted note">«Пришёл» и «пропустил» списывают один урок, «по уважительной причине» не списывает.</p>
        </div>
      </Page>
    )
  }

  return (
    <Page title="Сегодня" sub="Вторник, 24 ноября. Нажмите на группу, чтобы отметить посещение.">
      <div className="grid6">
        {groups.map((g) => {
          const list = groupStudents(db, g.n)
          const done = list.length > 0 && list.every((s) => s.mk[TODAY])
          return (
            <button key={g.n} type="button" className="glass c s3 groupCard" onClick={() => setGroupName(g.n)}>
              <div className="row between">
                <span className="lessonTime">{g.tm}</span>
                <Chip tone={done ? 'ok' : 'warn'}>{done ? 'Отмечено' : 'Ждёт отметки'}</Chip>
              </div>
              <b>{g.n}</b>
              <div className="muted">{g.rm} · учеников: {list.length}</div>
            </button>
          )
        })}
      </div>
    </Page>
  )
}
