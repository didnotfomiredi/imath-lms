import Formula from '../../components/Formula.jsx'
import { Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'

export default function StudentMaterials() {
  const { db } = useStore()
  return (
    <Page title="Материалы">
      <h3 className="muted sect">Темы</h3>
      {db.topics.map((t) => (
        <details className="glass fold" key={t.t}>
          <summary>{t.t}</summary>
          {t.x.split('|').map((line) => (
            <div className="fm" key={line}><Formula text={line} /></div>
          ))}
        </details>
      ))}
      <h3 className="muted sect">Формулы</h3>
      <div className="glass c">
        {db.formulas.map((f) => (
          <div className="li" key={f.t}>
            <div className="t"><b>{f.t}</b><div className="fm"><Formula text={f.x} /></div></div>
          </div>
        ))}
      </div>
    </Page>
  )
}
