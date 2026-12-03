import { useState } from 'react'
import { Avatar, Chip, Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { groupStudents, payStatus } from '../../lib/selectors.js'

const TABS = [['st', 'Ученики'], ['pr', 'Родители'], ['tc', 'Учителя'], ['gr', 'Группы']]

function Card({ title, onBack, children }) {
  return (
    <div className="glass c">
      <div className="row between"><b className="lead2">{title}</b><button type="button" className="btn" onClick={onBack}>← Назад</button></div>
      {children}
    </div>
  )
}

export default function AdminPeople() {
  const { db, update } = useStore()
  const toast = useToast()
  const [tab, setTab] = useState('st')
  const [sel, setSel] = useState(null)
  const [f1, setF1] = useState('')
  const [f2, setF2] = useState('')
  const [f3, setF3] = useState('')
  const [invite, setInvite] = useState(null)

  const parents = [...new Set(db.students.map((s) => s.par).filter(Boolean))]
  const kids = (p) => db.students.filter((s) => s.par === p)
  const teacherGroups = (t) => db.groups.filter((g) => g.t === t)
  const teacherCount = (t) => teacherGroups(t).reduce((sum, g) => sum + groupStudents(db, g.n).length, 0)

  const switchTab = (t) => {
    setTab(t)
    setSel(null)
    setInvite(null)
    setF1('')
    setF2('')
    setF3('')
  }

  const setGroup = (name, grp) => {
    update((d) => {
      d.students.find((s) => s.n === name).grp = grp
    })
    toast(grp ? `${name} добавлен в «${grp}»` : `${name} убран из группы`)
  }

  const add = (e) => {
    e.preventDefault()
    const name = f1.trim()
    if (!name) {
      toast('Введите имя или название')
      return
    }
    update((d) => {
      if (tab === 'st') d.students.push({ n: name, g: `${f2 || '—'} класс`, grp: '', l: 0, par: f3, mk: {}, hw: [], ts: [] })
      if (tab === 'pr') {
        d.phones[name] = f2 || '—'
        const child = d.students.find((s) => s.n === f3)
        if (child) child.par = name
      }
      if (tab === 'tc') d.teachers.push(name)
      if (tab === 'gr') d.groups.push({ n: name, tm: f2 || '—', rm: 'каб. —', t: f3 || d.teachers[0] })
    })
    if (tab !== 'gr') {
      const login = name.toLowerCase().replace(/[^a-zа-я]/g, '').slice(0, 6) + Math.floor(10 + Math.random() * 90)
      setInvite({ login, password: `demo${Math.floor(1000 + Math.random() * 9000)}` })
    }
    setF1('')
    setF2('')
    toast(`Добавлено: ${name}`)
  }

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      toast(`Скопировано: ${text}`)
    } catch {
      toast(`Не удалось скопировать: ${text}`)
    }
  }

  let list = null
  if (sel) {
    if (tab === 'st') {
      const s = db.students.find((x) => x.n === sel)
      const p = payStatus(s)
      list = (
        <Card title={s.n} onBack={() => setSel(null)}>
          <div className="kv">
            <span>Класс</span><b>{s.g}</b>
            <span>Родитель</span><b>{s.par || '—'}{s.par && db.phones[s.par] ? ` · ${db.phones[s.par]}` : ''}</b>
            <span>Оплата</span><b><Chip tone={p.tone}>{p.text}</Chip> уроков: {s.l}</b>
          </div>
          <label>Группа
            <select value={s.grp} onChange={(e) => setGroup(s.n, e.target.value)}>
              <option value="">— без группы —</option>
              {db.groups.map((g) => <option key={g.n}>{g.n}</option>)}
            </select>
          </label>
        </Card>
      )
    } else if (tab === 'pr') {
      list = (
        <Card title={sel} onBack={() => setSel(null)}>
          <div className="kv"><span>Телефон</span><b>{db.phones[sel] ?? '—'}</b></div>
          <div className="row"><button type="button" className="btn" onClick={() => copy(db.phones[sel] ?? '')}>Копировать номер</button></div>
          <h3 className="mt">За кем закреплён</h3>
          {kids(sel).map((s) => (
            <div className="li" key={s.n}><div className="t"><b>{s.n}</b><small>{s.g} · {s.grp || 'без группы'}</small></div><Chip tone={payStatus(s).tone}>Уроков: {s.l}</Chip></div>
          ))}
        </Card>
      )
    } else {
      list = (
        <Card title={sel} onBack={() => setSel(null)}>
          <div className="kv"><span>Филиал</span><b>Юнусабад</b><span>Групп</span><b>{teacherGroups(sel).length}</b><span>Всего учеников</span><b>{teacherCount(sel)}</b></div>
          <h3>Какие группы ведёт</h3>
          {teacherGroups(sel).map((g) => (
            <div className="li" key={g.n}><div className="t"><b>{g.n}</b><small>{g.tm} · {g.rm}</small></div><Chip>Учеников: {groupStudents(db, g.n).length}</Chip></div>
          ))}
        </Card>
      )
    }
  } else if (tab === 'st') {
    list = db.students.map((s) => {
      const p = payStatus(s)
      return (
        <div className="li" key={s.n}>
          <Avatar name={s.n} />
          <div className="t"><b>{s.n}</b><small>{s.g} · {s.grp || 'без группы'} · {s.par || '—'}</small></div>
          <Chip tone={p.tone}>{p.text}</Chip>
          <button type="button" className="btn" onClick={() => setSel(s.n)}>Карточка</button>
        </div>
      )
    })
  } else if (tab === 'pr') {
    list = parents.map((p) => (
      <div className="li" key={p}><Avatar name={p} /><div className="t"><b>{p}</b><small>Дети: {kids(p).map((k) => k.n).join(', ')}</small></div><button type="button" className="btn" onClick={() => setSel(p)}>Карточка</button></div>
    ))
  } else if (tab === 'tc') {
    list = db.teachers.map((t) => (
      <div className="li" key={t}><Avatar name={t} /><div className="t"><b>{t}</b><small>Групп: {teacherGroups(t).length} · учеников: {teacherCount(t)}</small></div><button type="button" className="btn" onClick={() => setSel(t)}>Карточка</button></div>
    ))
  } else {
    list = db.groups.map((g) => (
      <div className="li" key={g.n}><div className="t"><b>{g.n}</b><small>{g.tm} · {g.rm} · {g.t}</small></div><Chip>Учеников: {groupStudents(db, g.n).length}</Chip></div>
    ))
  }

  const labels = {
    st: ['Новый ученик', 'Класс', 'Родитель'],
    pr: ['Новый родитель', 'Телефон', 'Чей родитель'],
    tc: ['Новый учитель'],
    gr: ['Новая группа', 'Время', 'Учитель'],
  }[tab]

  return (
    <Page title="Люди">
      <div className="seg mb" role="group" aria-label="Раздел">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={tab === k} onClick={() => switchTab(k)}>{label}</button>
        ))}
      </div>
      <div className="grid6">
        <article className="glass c s4">{list}</article>
        <form className="glass c s2 frm1" onSubmit={add}>
          <h3>{labels[0]}</h3>
          <label>{tab === 'gr' ? 'Название' : 'Имя и фамилия'}<input value={f1} onChange={(e) => setF1(e.target.value)} autoComplete="off" /></label>
          {labels[1] && <label>{labels[1]}<input value={f2} onChange={(e) => setF2(e.target.value)} autoComplete="off" /></label>}
          {tab === 'st' && (
            <label>Родитель
              <select value={f3} onChange={(e) => setF3(e.target.value)}><option value="">— без родителя —</option>{parents.map((p) => <option key={p}>{p}</option>)}</select>
            </label>
          )}
          {tab === 'pr' && (
            <label>Чей родитель
              <select value={f3} onChange={(e) => setF3(e.target.value)}><option value="">— выберите —</option>{db.students.map((s) => <option key={s.n}>{s.n}</option>)}</select>
            </label>
          )}
          {tab === 'gr' && (
            <label>Учитель
              <select value={f3} onChange={(e) => setF3(e.target.value)}>{db.teachers.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
          )}
          <button className="btn main" type="submit">{tab === 'gr' ? 'Создать группу' : 'Добавить и выдать доступ'}</button>
          {invite && (
            <div className="invite"><b>Доступ выдан</b><br />Логин: {invite.login}<br />Пароль: {invite.password}</div>
          )}
        </form>
      </div>
    </Page>
  )
}
