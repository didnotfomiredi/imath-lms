import { API_URL } from './config.js'

// Общие данные школы. Здесь запросы сделаны через fetch (для сравнения с axios в requestsApi.js).
async function toJson(res) {
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export const loadDb = () =>
  fetch(`${API_URL}/db`, { signal: AbortSignal.timeout(4000) }).then(toJson)

export const saveDb = (db) =>
  fetch(`${API_URL}/db`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ db }),
    signal: AbortSignal.timeout(4000),
  }).then(toJson)
