import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import useApp from '../hooks/useApp.js'
import useAuth from '../auth/useAuth.js'
import useStore from '../store/useStore.js'
import { initials } from '../lib/constants.js'

// Общая оболочка кабинета: меню слева (на телефоне снизу по центру), шапка, переключатель темы.
export default function CabinetLayout({ items, badges = {}, children = null }) {
  const { theme, setTheme } = useApp()
  const { user, logout } = useAuth()
  const { reset, status } = useStore()
  const navigate = useNavigate()
  const [sure, setSure] = useState(false)

  const exit = () => {
    logout()
    navigate('/login')
  }

  const askReset = () => {
    if (sure) {
      reset()
      setSure(false)
    } else {
      setSure(true)
      setTimeout(() => setSure(false), 2500)
    }
  }

  return (
    <div className="app">
      <aside className="glass side">
        <div className="brand">I Math School<small>{user.label}</small></div>
        <nav aria-label="Разделы">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end={it.end} className="nb">
              <i>{it.icon}</i>
              {it.label}
              {badges[it.to] > 0 && <em>{badges[it.to]}</em>}
            </NavLink>
          ))}
        </nav>
        <div />
      </aside>
      <main>
        <div className="hd">
          <div className="who">
            <div className="av sm">{initials(user.name)}</div>
            <div>{user.name}<small>{user.label}</small></div>
          </div>
          <div className="r">
            <div className="seg" role="group" aria-label="Тема">
              {['dark', 'light'].map((m) => (
                <button key={m} type="button" aria-pressed={theme === m} onClick={() => setTheme(m)}>
                  {m === 'dark' ? 'Тёмная' : 'Светлая'}
                </button>
              ))}
            </div>
            <button type="button" className="chip" onClick={askReset}>{sure ? 'Точно сбросить?' : 'Сбросить демо'}</button>
            <button type="button" className="chip" onClick={exit}>Выйти</button>
          </div>
        </div>
        {status === 'offline' && (
          <div className="warnbox">Нет связи с сервером: изменения сохраняются только в этом браузере и отправятся, когда связь вернётся.</div>
        )}
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
