import { useCallback, useEffect, useMemo, useState } from 'react'
import { StoreContext } from './storeContext.js'
import { createSeed } from './seed.js'

const KEY = 'ims-db-v3'

// Общее хранилище данных для всех ролей. Пока в браузере (localStorage), позже заменим на сервер.
export default function StoreProvider({ children }) {
  const [db, setDb] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY)
      if (saved) return JSON.parse(saved)
    } catch {
      /* ничего страшного */
    }
    return createSeed()
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(db))
    } catch {
      /* хранилище недоступно */
    }
  }, [db])

  // update((draft) => { draft.income += 1 }): меняем копию данных и сохраняем.
  const update = useCallback((fn) => {
    setDb((prev) => {
      const next = structuredClone(prev)
      fn(next)
      return next
    })
  }, [])

  const reset = useCallback(() => setDb(createSeed()), [])
  const value = useMemo(() => ({ db, update, reset }), [db, update, reset])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
