import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Chip, Page } from '../../components/ui.jsx'
import { hwChip, scoreTone } from '../../lib/selectors.js'

function Chart({ tests }) {
  const t = [...tests].reverse()
  const step = 280 / Math.max(t.length - 1, 1)
  const pts = t.map((x, i) => `${20 + i * step},${130 - x.sc * 1.1}`).join(' ')
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="График результатов тестов" className="chart">
      <path d="M0 130H320M0 80H320M0 30H320" stroke="currentColor" strokeOpacity=".12" />
      <polyline className="ln" pathLength="1" points={pts} />
      {t.map((x, i) => (
        <circle key={i} cx={20 + i * step} cy={130 - x.sc * 1.1} r="4" fill="currentColor" />
      ))}
    </svg>
  )
}

export default function ParentPerformance() {
  const { kid: k } = useOutletContext()
  const [tab, setTab] = useState('hw')

  return (
    <Page title="Успеваемость" sub={k.n}>
      <div className="seg mb" role="group" aria-label="Раздел">
        <button type="button" aria-pressed={tab === 'hw'} onClick={() => setTab('hw')}>Домашние задания</button>
        <button type="button" aria-pressed={tab === 'ts'} onClick={() => setTab('ts')}>Тесты</button>
      </div>
      {tab === 'hw' ? (
        <div className="glass c">
          <h3>История домашних заданий</h3>
          {k.hw.length === 0 && <p className="muted">Заданий пока нет.</p>}
          {k.hw.map((a) => {
            const c = hwChip(a)
            return (
              <div className="li" key={a.id}>
                <div className="t"><b>{a.t}</b><small>{a.k}</small></div>
                <Chip tone={c.tone}>{c.text}</Chip>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="grid6">
          <article className="glass c s3">
            <h3>История тестов</h3>
            {k.ts.map((t, i) => (
              <div className="li" key={`${t.n}${i}`}><div className="t"><b>{t.n}</b></div><Chip tone={scoreTone(t.sc)}>{t.sc}%</Chip></div>
            ))}
          </article>
          <article className="glass c s3">
            <h3>Динамика результатов</h3>
            {k.ts.length > 0 && <Chart tests={k.ts} />}
            {k.ts.length > 1 && <p className="muted">{k.ts[k.ts.length - 1].sc}% → {k.ts[0].sc}%</p>}
          </article>
        </div>
      )}
    </Page>
  )
}
