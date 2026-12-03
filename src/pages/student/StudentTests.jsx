import { useState } from 'react'
import Formula from '../../components/Formula.jsx'
import { Bar, Chip, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import { findStudent, scoreTone, testsFor } from '../../lib/selectors.js'

const show = (s) => (/^-?\d+\/\d+$/.test(s) ? `{${s}}` : s)

function Runner({ test, onFinish, onExit }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [ok, setOk] = useState(0)
  const q = test.qs[i]

  const choose = (x) => {
    if (picked !== null) return
    setPicked(x)
    if (x === q.a) setOk((v) => v + 1)
  }

  const next = () => {
    if (i + 1 >= test.qs.length) {
      onFinish(Math.round((ok / test.qs.length) * 100))
      return
    }
    setI(i + 1)
    setPicked(null)
  }

  return (
    <div className="glass c">
      <div className="row between">
        <b>{test.name} · вопрос {i + 1} из {test.qs.length}</b>
        <button type="button" className="btn" onClick={onExit}>Выйти</button>
      </div>
      <Bar value={(i / test.qs.length) * 100} />
      <div className="quizQ"><Formula text={q.q} /></div>
      {q.o.map((x) => (
        <button
          key={x}
          type="button"
          className={`opt${picked !== null && x === q.a ? ' ok' : ''}${picked === x && x !== q.a ? ' bad' : ''}`}
          disabled={picked !== null}
          onClick={() => choose(x)}
        >
          <Formula text={show(x)} />
        </button>
      ))}
      {picked !== null && <div className="row mt"><button type="button" className="btn main" onClick={next}>{i + 1 >= test.qs.length ? 'Результат' : 'Дальше'}</button></div>}
    </div>
  )
}

export default function StudentTests() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const me = findStudent(db, user.name)
  const [runId, setRunId] = useState(null)
  const [score, setScore] = useState(null)
  const doneIds = me.ts.filter((t) => t.id).map((t) => t.id)
  const available = testsFor(db, me).filter((t) => !doneIds.includes(t.id))
  const running = db.tests.find((t) => t.id === runId)

  const finish = (sc) => {
    update((d) => {
      d.students.find((x) => x.n === user.name).ts.unshift({ id: running.id, n: running.name, sc })
    })
    setScore({ name: running.name, sc })
    setRunId(null)
  }

  if (running) return <Page title="Тест"><Runner test={running} onFinish={finish} onExit={() => setRunId(null)} /></Page>

  return (
    <Page title="Тесты" sub="Тесты выдаёт учитель. Каждый доступен 7 дней и проходится прямо на сайте.">
      {score && (
        <div className="glass c center-box mb">
          <div className="big">{score.sc}<small>%</small></div>
          <p className="muted">{score.name}: тест пройден, учитель и родитель уже видят результат.</p>
        </div>
      )}
      <div className="glass c">
        <h3>Доступные тесты</h3>
        {available.length === 0 && <p className="muted">Новых тестов нет.</p>}
        {available.map((t) => (
          <div className="li" key={t.id}>
            <div className="t"><b>{t.name}</b><small>Выдал учитель · тема: {t.topic}</small></div>
            <Chip tone={t.left <= 2 ? 'warn' : 'blue'}>Ещё {t.left} дн.</Chip>
            <button type="button" className="btn main" onClick={() => { setScore(null); setRunId(t.id) }}>Пройти</button>
          </div>
        ))}
      </div>
      <div className="glass c mt">
        <h3>История</h3>
        {me.ts.map((t, k) => (
          <div className="li" key={`${t.n}${k}`}>
            <div className="t"><b>{t.n}</b></div>
            <Chip tone={scoreTone(t.sc)}>{t.sc}%</Chip>
          </div>
        ))}
      </div>
    </Page>
  )
}
