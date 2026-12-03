import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Formula from '../../components/Formula.jsx'
import { Chip, Page } from '../../components/ui.jsx'
import useAuth from '../../auth/useAuth.js'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { buildExercises, isCorrect } from '../../lib/exercises.js'
import { dueText, findStudent, hwChip } from '../../lib/selectors.js'

export default function StudentHomework() {
  const { user } = useAuth()
  const { db, update } = useStore()
  const toast = useToast()
  const [params] = useSearchParams()
  const me = findStudent(db, user.name)
  const [openId, setOpenId] = useState(() => Number(params.get('do')) || null)
  const [phase, setPhase] = useState('do')
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const hw = me.hw.find((a) => a.id === openId && (a.st === 'open' || phase !== 'do'))
  const exercises = useMemo(() => (hw ? buildExercises(hw.t, hw.id * 77, 50) : []), [hw])
  const filled = Object.values(answers).filter(Boolean).length

  const back = () => {
    setOpenId(null)
    setPhase('do')
    setAnswers({})
    setResult(null)
  }

  const send = () => {
    const mistakes = []
    let score = 0
    exercises.forEach((e, i) => {
      if (isCorrect(answers[i], e.a)) score += 1
      else mistakes.push({ n: i + 1, q: e.q, my: answers[i] || 'пусто', a: e.a, s: e.s })
    })
    const id = hw.id
    setPhase('wait')
    timer.current = setTimeout(() => {
      update((d) => {
        const item = d.students.find((x) => x.n === user.name).hw.find((a) => a.id === id)
        item.st = 'checked'
        item.sc = score
      })
      setResult({ score, mistakes, topic: hw.t })
      setPhase('res')
      toast(`Проверено: ${score} из 50. Учитель и родитель уже видят результат.`)
    }, 1700)
  }

  if (phase === 'wait') {
    return (
      <Page title="Проверка">
        <div className="glass c center-box"><div className="big sm">ИИ проверяет…</div></div>
      </Page>
    )
  }

  if (phase === 'res' && result) {
    return (
      <Page title="Разбор">
        <div className="glass c">
          <div className="row between">
            <b className="lead2">{result.topic}: {result.score} из 50</b>
            <button type="button" className="btn" onClick={back}>← К заданиям</button>
          </div>
          {result.mistakes.length === 0 && <p className="muted">Ошибок нет!</p>}
          {result.mistakes.map((m) => (
            <div className="mis" key={m.n}>
              <b>№{m.n}. <Formula text={m.q} /></b>
              <p>Ваш ответ: <b className="r">{m.my}</b> · Верный: <b className="g">{m.a}</b></p>
              <p>Как решать: {m.s}</p>
            </div>
          ))}
        </div>
      </Page>
    )
  }

  if (hw) {
    return (
      <Page title={hw.t}>
        <div className="glass c">
          <div className="row between">
            <div className="muted">{hw.k} · {dueText(hw)} · ответы вводятся вручную</div>
            <button type="button" className="btn" onClick={back}>← Назад</button>
          </div>
          <div className="muted mt">Заполнено {filled} из 50</div>
          <div className="ex">
            {exercises.map((e, i) => (
              <div className="li" key={i}>
                <span className="n">{i + 1}.</span>
                <span className="q"><Formula text={e.q} /></span>
                <input value={answers[i] ?? ''} onChange={(ev) => setAnswers((p) => ({ ...p, [i]: ev.target.value }))} aria-label={`Ответ ${i + 1}`} autoComplete="off" />
              </div>
            ))}
          </div>
          <div className="row mt"><button type="button" className="btn main" onClick={send}>Отправить на проверку</button></div>
        </div>
      </Page>
    )
  }

  return (
    <Page title="Задания">
      <div className="glass c">
        {me.hw.length === 0 && <p className="muted">Заданий пока нет.</p>}
        {me.hw.map((a) => {
          const chip = hwChip(a)
          return (
            <div className="li" key={a.id}>
              <div className="t"><b>{a.t}</b><small>{a.k} · 50 примеров</small></div>
              <Chip tone={chip.tone}>{chip.text}</Chip>
              {a.st === 'open' && <button type="button" className="btn main" onClick={() => setOpenId(a.id)}>Сделать задание</button>}
              {a.st === 'locked' && <button type="button" className="btn" onClick={() => toast('Задание закрыто. Чтобы открыть его, обратитесь к учителю.')}>Как открыть</button>}
            </div>
          )
        })}
      </div>
    </Page>
  )
}
