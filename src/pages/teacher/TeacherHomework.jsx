import { useState } from 'react'
import Formula from '../../components/Formula.jsx'
import PdfDrop from '../../components/PdfDrop.jsx'
import { Chip, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { MONTHS } from '../../lib/constants.js'
import { TOPICS, buildExercises, hashText } from '../../lib/exercises.js'
import { teacherGroups } from '../../lib/selectors.js'

export default function TeacherHomework() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const toast = useToast()
  const groups = teacherGroups(db, user.name)
  const mine = db.students.filter((s) => groups.some((g) => g.n === s.grp))
  const [draft, setDraft] = useState(null)
  const [kind, setKind] = useState('Домашнее')
  const [due, setDue] = useState('2026-11-28')
  const [who, setWho] = useState(`g${groups[0]?.n ?? ''}`)

  const onPdf = (file) => {
    const h = hashText(file)
    const topic = TOPICS[h % 4]
    setDraft({ file, topic, seed: h, ex: buildExercises(topic, h, 30 + (h % 31)) })
  }

  const changeTopic = (topic) =>
    setDraft((d) => ({ ...d, topic, ex: buildExercises(topic, d.seed, d.ex.length) }))

  const give = () => {
    const days = Math.round((new Date(due) - new Date('2026-11-24')) / 86400000)
    if (!due || days < 1) {
      toast('Выберите срок позже сегодняшнего дня')
      return
    }
    if (draft.ex.length === 0) {
      toast('В задании нет примеров')
      return
    }
    const targets = who[0] === 'g' ? mine.filter((s) => s.grp === who.slice(1)).map((s) => s.n) : [who.slice(1)]
    const date = new Date(due)
    update((d) => {
      targets.forEach((n) => {
        d.students.find((s) => s.n === n).hw.unshift({ id: d.nid++, t: draft.topic, k: kind, dd: days, st: 'open' })
      })
      d.issued.unshift({ w: who.slice(1), t: draft.topic, k: kind, d: `${date.getDate()} ${MONTHS[date.getMonth()]}` })
    })
    toast(`Задание выдано: ${who.slice(1)}. Оно уже у ученика и в истории родителя.`)
    setDraft(null)
  }

  return (
    <Page title="Задания" sub="Загрузите PDF с заданиями: ИИ соберёт из него задание для учеников.">
      <PdfDrop hint="Нажмите, чтобы выбрать PDF с заданиями" onResult={onPdf} />
      {draft && (
        <div className="glass c mt">
          <h3>Черновик · {draft.file}</h3>
          <div className="warnbox">Черновик от ИИ. Проверьте и поправьте всё перед выдачей: ИИ может ошибиться в формулах и ответах.</div>
          <div className="frm3">
            <label>Тема
              <select value={draft.topic} onChange={(e) => changeTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label>Тип
              <select value={kind} onChange={(e) => setKind(e.target.value)}><option>Домашнее</option><option>Повторение</option></select>
            </label>
            <label>Срок сдачи<input type="date" value={due} onChange={(e) => setDue(e.target.value)} /></label>
            <label className="wide">Кому
              <select value={who} onChange={(e) => setWho(e.target.value)}>
                <optgroup label="Группы">{groups.map((g) => <option key={g.n} value={`g${g.n}`}>{g.n}</option>)}</optgroup>
                <optgroup label="Ученики">{mine.map((s) => <option key={s.n} value={`s${s.n}`}>{s.n}</option>)}</optgroup>
              </select>
            </label>
          </div>
          <p className="muted">Примеров: <b>{draft.ex.length}</b></p>
          <div className="ex">
            {draft.ex.map((e, i) => (
              <div className="li" key={i}>
                <span className="n">{i + 1}.</span>
                <span className="q"><Formula text={e.q} /></span>
                <input value={e.a} aria-label={`Ответ ${i + 1}`} onChange={(ev) => setDraft((d) => ({ ...d, ex: d.ex.map((x, k) => (k === i ? { ...x, a: ev.target.value } : x)) }))} />
                <button type="button" className="x" aria-label="Убрать" onClick={() => setDraft((d) => ({ ...d, ex: d.ex.filter((_, k) => k !== i) }))}>✕</button>
              </div>
            ))}
          </div>
          <div className="row mt">
            <button type="button" className="btn main" onClick={give}>Выдать задание</button>
            <button type="button" className="btn" onClick={() => setDraft(null)}>Отменить</button>
          </div>
        </div>
      )}
      <div className="glass c mt">
        <h3>Выданные задания</h3>
        {db.issued.map((a, i) => (
          <div className="li" key={i}><div className="t"><b>{a.w} · {a.t}</b><small>{a.k} · до {a.d}</small></div><Chip tone="blue">Выдано</Chip></div>
        ))}
      </div>
    </Page>
  )
}
