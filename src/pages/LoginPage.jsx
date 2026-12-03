import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import useApp from '../hooks/useApp.js'
import { DEMO_PASSWORD } from '../auth/accounts.js'

const DEMO = [
  ['azizk', 'Ученик'],
  ['dilnoza', 'Родитель'],
  ['malika', 'Преподаватель'],
  ['admin', 'Админ'],
]

export default function LoginPage() {
  const { user, login } = useAuth()
  const { theme, setTheme } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={`/${user.role}`} replace />

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !password) {
      setError('Введите логин и пароль')
      return
    }
    setBusy(true)
    setError('')
    setTimeout(() => {
      const u = login(name, password)
      if (u) {
        navigate(`/${u.role}`, { replace: true })
      } else {
        setBusy(false)
        setError('Неверный логин или пароль')
      }
    }, 600)
  }

  return (
    <div className="center-page">
      <form className="glass card narrow" onSubmit={submit} noValidate>
        <div className="row between">
          <div className="logo">I Math School<small className="muted"> LMS</small></div>
          <div className="seg" role="group" aria-label="Тема">
            {['dark', 'light'].map((m) => (
              <button key={m} type="button" aria-pressed={theme === m} onClick={() => setTheme(m)}>
                {m === 'dark' ? 'Тёмная' : 'Светлая'}
              </button>
            ))}
          </div>
        </div>
        <h2>Вход</h2>
        <p className="muted">Один вход для учеников, родителей, преподавателей и администраторов.</p>
        <label>
          Логин или код приглашения
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="username" autoCapitalize="none" />
        </label>
        <label>
          Пароль
          <span className="pw">
            <input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <button type="button" onClick={() => setShow((v) => !v)}>{show ? 'Скрыть' : 'Показать'}</button>
          </span>
        </label>
        <div className="err" role="alert">{error}</div>
        <button className="btn main" type="submit" disabled={busy}>{busy ? 'Проверяем…' : 'Войти'}</button>
        <div className="demo">
          <span className="muted">Демо-аккаунты:</span>
          {DEMO.map(([login_, label]) => (
            <button key={login_} type="button" className="chip" onClick={() => { setName(login_); setPassword(DEMO_PASSWORD); setError('') }}>
              {label}
            </button>
          ))}
        </div>
        <Link className="link" to="/">← На сайт школы</Link>
      </form>
    </div>
  )
}
