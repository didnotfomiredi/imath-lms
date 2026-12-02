const WEEK = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
const SIGN = { p: '✓', a: '✕', e: '●' }

// Календарь посещений за ноябрь 2026 (1 ноября: воскресенье).
export default function Calendar({ marks }) {
  const cells = []
  for (let i = 0; i < 6; i += 1) cells.push(<div key={`e${i}`} className="d empty" />)
  for (let d = 1; d <= 30; d += 1) {
    const m = marks[d]
    const upcoming = !m && (d === 24 || d === 26)
    cells.push(
      <div key={d} className={`d${m ? ` ${m}` : ''}${upcoming ? ' u' : ''}`}>{SIGN[m] ?? d}</div>,
    )
  }
  return (
    <>
      <div className="cal">
        {WEEK.map((w) => (
          <div key={w} className="w">{w}</div>
        ))}
        {cells}
      </div>
      <div className="leg">
        <span><b className="g">✓</b> пришёл</span>
        <span><b className="r">✕</b> пропустил</span>
        <span><b className="b">●</b> по уважительной причине</span>
      </div>
    </>
  )
}
