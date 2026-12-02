import { useEffect, useRef, useState } from 'react'
import useToast from '../toast/useToast.js'

// Загрузка PDF. Содержимое файла пока не читается: «ИИ» имитируется.
// Настоящий разбор (чтение PDF и запрос к ИИ) будет делать сервер.
export default function PdfDrop({ hint, onResult }) {
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [name, setName] = useState('')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const pick = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (!/\.pdf$/i.test(file.name)) {
      toast('Нужен файл в формате PDF')
      return
    }
    setName(file.name)
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      onResult(file.name)
    }, 1900)
  }

  return (
    <>
      <label className="drop">
        <input type="file" accept="application/pdf,.pdf" onChange={pick} disabled={busy} />
        <b>Загрузить PDF</b>
        <span className="muted">{hint}</span>
      </label>
      {busy && (
        <div className="analyzing">
          <p className="muted">ИИ читает «{name}»…</p>
          <div className="bar run"><i /></div>
        </div>
      )}
    </>
  )
}
