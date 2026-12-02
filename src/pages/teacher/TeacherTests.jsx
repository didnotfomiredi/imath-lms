import { useState } from 'react'
import Formula from '../../components/Formula.jsx'
import PdfDrop from '../../components/PdfDrop.jsx'
import { Chip, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { TOPICS, buildQuiz, hashText } from '../../lib/exercises.js'
import { teacherGroups } from '../../lib/selectors.js'

const show = (s) => (/^-?\d+\/\d+$/.test(s) ? `{${s}}` : s)

export default function TeacherTests() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const toast = useToast()
  const groups = teacherGroups(db, user.name)
  const mine = db.students.filter((s) => groups.some((g) => g.n === s.grp))
  const [draft, setDraft] = useState(null)
  const [who, setWho] = useState('all')

  const onPdf = (file) => {
    const h = hashText(file)
    const topic = TOPICS[h % 4]
    setDraft({ file, topic, name: file.replace(/\.pdf$/i, ''), qs: buildQuiz(topic, h, 10) })
  }

  const give = () => {
    if (!draft.name.trim() || draft.qs.length === 0) {
      toast('Нужны название и вопросы')
      return
    }
    update((d) => {
      d.tests.unshift({ id: d.nid++, name: draft.name.trim(), topic: draft.topic, who, left: 7, qs: draft.qs })
    })
    toast('Тест выдан на 7 дней. Ученики уже видят его.')
    setDraft(null)
  }

  return (
    <Page title="Тесты" sub="Загрузите PDF с тестом: ИИ превратит его в тест на сайте.">
      <PdfDrop hint="Нажмите, чтобы выбрать PDF с тестом" onResult={onPdf} />
      {draft && (
        <div className="glass c mt">
          <h3>Черновик теста · {draft.file}</h3>
          <div className="warnbox">Черновик от ИИ. Проверьте вопросы и отметьте верные ответы перед выдачей.</div>
          <div className="frm3">
            <label className="wide">Название теста<input value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} /></label>
            <label className="wide">Кому
              <select value={who} onChange={(e) => setWho(e.target.value)}>
                <option value="all">Все ученики</option>
                <optgroup label="Группы">{groups.map((g) => <option key={g.n} value={g.n}>{g.n}</option>)}</optgroup>
                <optgroup label="Ученики">{mine.map((s) => <option key={s.n} value={s.n}>{s.n}</option>)}</optgroup>
              </select>
            </label>
          </div>
          <p className="muted">Вопросов: <b>{draft.qs.length}</b>. Отметьте верный ответ точкой.</p>
          {draft.qs.map((q, i) => (
            <div className="qb" key={i}>
              <div className="row between">
                <div className="quizQ sm"><Formula text={`${i + 1}. ${q.q}`} /></div>
                <button type="button" className="x" aria-label="Убрать" onClick={() => setDraft((d) => ({ ...d, qs: d.qs.filter((_, k) => k !== i) }))}>✕</button>
              </div>
              {q.o.map((o) => (
                <label className="radio" key={o}>
                  <input type="radio" name={`q${i}`} checked={q.a === o} onChange={() => setDraft((d) => ({ ...d, qs: d.qs.map((x, k) => (k === i ? { ...x, a: o } : x)) }))} />
                  <Formula text={show(o)} />
                </label>
              ))}
            </div>
          ))}
          <div className="row mt">
            <button type="button" className="btn main" onClick={give}>Выдать тест на 7 дней</button>
            <button type="button" className="btn" onClick={() => setDraft(null)}>Отменить</button>
          </div>
        </div>
      )}
      <div className="glass c mt">
        <h3>Выданные тесты</h3>
        {db.tests.map((t) => (
          <div className="li" key={t.id}>
            <div className="t"><b>{t.name}</b><small>{t.who === 'all' ? 'Все ученики' : t.who} · {t.qs.length} вопросов · виден ещё {t.left} дн.</small></div>
            <Chip tone="blue">Выдан</Chip>
          </div>
        ))}
      </div>
    </Page>
  )
}
