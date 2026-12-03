import { useCallback, useEffect, useRef, useState } from 'react'
import { ToastContext } from './toastContext.js'

export default function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const timer = useRef(null)

  const toast = useCallback((text) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 2600)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className={`toast${message ? ' on' : ''}`} role="status">{message}</div>
    </ToastContext.Provider>
  )
}
