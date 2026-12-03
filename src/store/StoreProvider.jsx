import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { StoreContext } from './storeContext.js'
import { createSeed } from './seed.js'
import { loadDb, saveDb } from '../api/dbApi.js'
import { USE_SERVER } from '../api/config.js'

const KEY = 'ims-db-v4'
const readLocal = () => {
  try {
    const saved = localStorage.getItem(KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

// Общие данные для всех ролей.
// Без сервера (VITE_API_URL не задан): всё хранится в браузере (localStorage).
// С сервером: источник правды сервер, а при обрыве связи работаем локально и досылаем изменения.
export default function StoreProvider({ children }) {
  const [db, setDb] = useState(() => (USE_SERVER ? null : (readLocal() ?? createSeed())))
  const [status, setStatus] = useState(USE_SERVER ? 'loading' : 'local') // loading | online | offline | local
  const dbRef = useRef(db)
  const versionRef = useRef(0)
  const dirty = useRef(false) // есть изменения, которые ещё не дошли до сервера
  const seq = useRef(0)
  const saveTimer = useRef(null)

  const flush = useCallback(async () => {
    clearTimeout(saveTimer.current)
    const mine = seq.current
    try {
      const res = await saveDb(dbRef.current)
      versionRef.current = res.version
      if (seq.current === mine) dirty.current = false
      setStatus('online')
    } catch {
      setStatus('offline')
    }
  }, [])

  // Первая загрузка: берём данные с сервера. Если там пусто, отправляем начальные данные.
  useEffect(() => {
    if (!USE_SERVER) return undefined
    let alive = true
    ;(async () => {
      try {
        const remote = await loadDb()
        if (!alive) return
        let next = remote.db
        if (next) {
          versionRef.current = remote.version
        } else {
          next = readLocal() ?? createSeed()
          const saved = await saveDb(next)
          versionRef.current = saved.version
        }
        dbRef.current = next
        setDb(next)
        setStatus('online')
      } catch {
        if (!alive) return
        const next = readLocal() ?? createSeed()
        dbRef.current = next
        dirty.current = true
        setDb(next)
        setStatus('offline')
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  // Каждые 5 секунд смотрим, не изменил ли данные кто-то другой (учитель, админ и т. д.).
  const ready = USE_SERVER && status !== 'loading'
  useEffect(() => {
    if (!ready) return undefined
    const id = setInterval(async () => {
      if (dirty.current) {
        flush()
        return
      }
      try {
        const remote = await loadDb()
        if (remote.db && remote.version !== versionRef.current && !dirty.current) {
          versionRef.current = remote.version
          dbRef.current = remote.db
          setDb(remote.db)
        }
        setStatus('online')
      } catch {
        setStatus('offline')
      }
    }, 5000)
    return () => clearInterval(id)
  }, [ready, flush])

  // update((draft) => { draft.income += 1 }): меняем копию данных, сохраняем локально и на сервере.
  const update = useCallback(
    (fn) => {
      const next = structuredClone(dbRef.current)
      fn(next)
      dbRef.current = next
      seq.current += 1
      dirty.current = true
      setDb(next)
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* хранилище недоступно */
      }
      if (USE_SERVER) {
        clearTimeout(saveTimer.current)
        saveTimer.current = setTimeout(flush, 400)
      }
    },
    [flush],
  )

  const reset = useCallback(() => update((d) => Object.assign(d, createSeed())), [update])

  useEffect(() => () => clearTimeout(saveTimer.current), [])

  const value = useMemo(() => ({ db, update, reset, status }), [db, update, reset, status])

  if (!db) {
    return (
      <div className="center-page">
        <div className="glass card narrow"><h2>Загрузка…</h2><p className="muted">Подключаемся к серверу.</p></div>
      </div>
    )
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
