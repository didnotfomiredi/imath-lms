import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'
import { ACCOUNTS, DEMO_PASSWORD } from './accounts.js'

const KEY = 'ims-user'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY))
    } catch {
      return null
    }
  })

  const login = useCallback((loginName, password) => {
    const acc = ACCOUNTS[loginName.trim().toLowerCase()]
    if (!acc || password !== DEMO_PASSWORD) return null
    const next = { login: loginName.trim().toLowerCase(), ...acc }
    setUser(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* ничего страшного */
    }
    return next
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ничего страшного */
    }
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
