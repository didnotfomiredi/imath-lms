import { useState } from 'react'
import useApp from '../hooks/useApp.js'
import useStore from '../store/useStore.js'

const EMPTY = { name: '', surname: '', grade: '', age: '', phone: '' }

export default function ConsultForm({ branch, onBranch }) {
  const { t } = useApp()
  const { update } = useStore()
  const s = t.sign
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const [done, setDone] = useState('')

  const change = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setDone('')
    const age = Number(form.age)
    if (!form.name.trim() || !form.surname.trim() || !form.grade || branch === '') {
      setError(s.errFill)
      return
    }
    if (!age || age < 5 || age > 19) {
      setError(s.errAge)
      return
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      setError(s.errPhone)
      return
    }
    setError('')
    // Заявка попадает в раздел «Заявки» у админа. Позже здесь будет axios.post('/api/requests', ...)
    update((d) => {
      d.requests.unshift({
        id: d.nid++,
        n: `${form.name.trim()} ${form.surname.trim()}`,
        c: `${form.grade} класс`,
        a: age,
        p: form.phone.trim(),
        s: 'Новая',
        w: 'только что',
      })
    })
    setDone(s.ok.replace('{branch}', t.branches.items[Number(branch)].n))
    setForm(EMPTY)
    onBranch('')
  }

  return (
    <form className="glass sign" onSubmit={submit} noValidate>
      <label>
        {s.name}
        <input value={form.name} onChange={change('name')} autoComplete="given-name" />
      </label>
      <label>
        {s.surname}
        <input value={form.surname} onChange={change('surname')} autoComplete="family-name" />
      </label>
      <label>
        {s.grade}
        <select value={form.grade} onChange={change('grade')}>
          <option value="">{s.choose}</option>
          {Array.from({ length: 11 }, (_, i) => (
            <option key={i + 1} value={i + 1}>{i + 1} {s.gradeWord}</option>
          ))}
        </select>
      </label>
      <label>
        {s.age}
        <input type="number" min="5" max="19" inputMode="numeric" value={form.age} onChange={change('age')} />
      </label>
      <label>
        {s.phone}
        <input type="tel" placeholder="+998 __ ___ __ __" value={form.phone} onChange={change('phone')} autoComplete="tel" />
      </label>
      <label>
        {s.branch}
        <select value={branch} onChange={(e) => onBranch(e.target.value)}>
          <option value="">{s.choose}</option>
          {t.branches.items.map((b, i) => (
            <option key={b.n} value={i}>{b.n}</option>
          ))}
        </select>
      </label>
      <button className="btn main wide" type="submit">{s.submit}</button>
      <div className="err" role="alert">{error}</div>
      <div className="sent" role="status">{done}</div>
    </form>
  )
}
