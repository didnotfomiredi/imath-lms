import { useState } from 'react'
import Formula from '../../components/Formula.jsx'
import PdfDrop from '../../components/PdfDrop.jsx'
import { Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { hashText } from '../../lib/exercises.js'

const PRESETS = [
  { topics: [{ t: 'Единичная окружность', x: 'sin α = y, cos α = x' }], formulas: [{ t: 'Основное тождество', x: 'sin^2 α + cos^2 α = 1' }, { t: 'Синус двойного угла', x: 'sin 2α = 2 sin α cos α' }] },
  { topics: [{ t: 'Теорема Виета', x: 'x1 + x2 = −b/a|x1 · x2 = c/a' }], formulas: [{ t: 'Корни уравнения', x: 'x = {−b ± √[D]/2a}' }, { t: 'Дискриминант', x: 'D = b^2 − 4ac' }] },
  { topics: [{ t: 'Сокращённое умножение', x: 'Квадраты суммы и разности' }], formulas: [{ t: 'Квадрат суммы', x: '(a + b)^2 = a^2 + 2ab + b^2' }, { t: 'Разность квадратов', x: 'a^2 − b^2 = (a − b)(a + b)' }] },
]

export default function TeacherMaterials() {
  const { db, update } = useStore()
  const toast = useToast()
  const [draft, setDraft] = useState(null)

  const onPdf = (file) => {
    const p = PRESETS[hashText(file) % 3]
    setDraft({
      file,
      items: [
        ...p.topics.map((x) => ({ ...x, kind: 'topic', on: true })),
        ...p.formulas.map((x) => ({ ...x, kind: 'formula', on: true })),
      ],
    })
  }

  const toggle = (i) => setDraft((d) => ({ ...d, items: d.items.map((x, k) => (k === i ? { ...x, on: !x.on } : x)) }))

  const give = () => {
    const chosen = draft.items.filter((x) => x.on)
    if (chosen.length === 0) {
      toast('Отметьте, что выдать')
      return
    }
    update((d) => {
      chosen.forEach((x) => (x.kind === 'topic' ? d.topics : d.formulas).unshift({ t: x.t, x: x.x }))
    })
    toast(`Выдано материалов: ${chosen.length}. Ученики уже видят их.`)
    setDraft(null)
  }

  return (
    <Page title="Материалы" sub="Загрузите PDF: ИИ выделит темы и формулы, а вы выберете, что выдать.">
      <PdfDrop hint="Нажмите, чтобы выбрать PDF с материалами" onResult={onPdf} />
      {draft && (
        <div className="glass c mt">
          <h3>ИИ нашёл в «{draft.file}»</h3>
          <div className="warnbox">Черновик от ИИ. Проверьте перед выдачей.</div>
          {draft.items.map((x, i) => (
            <div className="li" key={`${x.t}${i}`}>
              <input type="checkbox" checked={x.on} onChange={() => toggle(i)} aria-label="Выдать" />
              <div className="t"><b>{x.t}</b> <small>{x.kind === 'topic' ? 'тема' : 'формула'}</small><div className="fm"><Formula text={x.x} /></div></div>
            </div>
          ))}
          <div className="row mt">
            <button type="button" className="btn main" onClick={give}>Выдать выбранное</button>
            <button type="button" className="btn" onClick={() => setDraft(null)}>Отменить</button>
          </div>
        </div>
      )}
      <div className="glass c mt">
        <h3>Выданные материалы</h3>
        {[...db.topics.map((x) => ({ ...x, k: 'Тема' })), ...db.formulas.map((x) => ({ ...x, k: 'Формула' }))].map((x, i) => (
          <div className="li" key={`${x.t}${i}`}><div className="t"><b>{x.t}</b><small>{x.k}</small></div></div>
        ))}
      </div>
    </Page>
  )
}
