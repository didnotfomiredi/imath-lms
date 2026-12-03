import { useCallback, useEffect, useState } from 'react'
import { deleteRequest, listRequests, updateRequest } from '../api/requestsApi.js'

// Заявки с сайта: список с сервера (обновляется каждые 8 секунд) и операции PUT и DELETE.
export default function useRequests() {
  const [items, setItems] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    try {
      setItems(await listRequests())
      setError(false)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    const id = setInterval(refresh, 8000)
    return () => clearInterval(id)
  }, [refresh])

  const setStatus = useCallback(
    async (id, s) => {
      await updateRequest(id, { s })
      await refresh()
    },
    [refresh],
  )

  const remove = useCallback(
    async (id) => {
      await deleteRequest(id)
      await refresh()
    },
    [refresh],
  )

  return { items, error, loading, refresh, setStatus, remove }
}
