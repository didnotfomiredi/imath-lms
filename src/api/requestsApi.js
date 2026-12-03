import { http } from './http.js'
import { API_URL, USE_SERVER } from './config.js'

// ---------- Режим без сервера: заявки лежат в localStorage этого браузера ----------
const KEY = 'ims-requests'
const hoursAgo = (h) => new Date(Date.now() - h * 3600e3).toISOString()

function readLocal() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(saved)) return saved
  } catch {
    /* ничего страшного */
  }
  return [
    { id: 1, n: 'Лола Эргашева', c: '7 класс', a: 13, p: '+998 90 123-45-67', b: 'Юнусабад', s: 'Новая', at: hoursAgo(1) },
    { id: 2, n: 'Жасур Каримов', c: '10 класс', a: 16, p: '+998 93 555-12-00', b: 'Юнусабад', s: 'Новая', at: hoursAgo(26) },
    { id: 3, n: 'Мадиёр Саидов', c: '9 класс', a: 15, p: '+998 97 700-30-30', b: 'Юнусабад', s: 'Связались', at: hoursAgo(96) },
  ]
}

function writeLocal(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* хранилище недоступно */
  }
}

const local = {
  list: async () => readLocal(),
  update: async (id, patch) => {
    const list = readLocal()
    const item = list.find((r) => r.id === id)
    if (!item) throw new Error('Заявка не найдена')
    Object.assign(item, patch)
    writeLocal(list)
    return item
  },
  remove: async (id) => writeLocal(readLocal().filter((r) => r.id !== id)),
  create: async (p) => {
    const list = readLocal()
    const item = {
      id: Math.max(0, ...list.map((r) => r.id)) + 1,
      n: `${p.name.trim()} ${p.surname.trim()}`,
      c: `${p.grade} класс`,
      a: Number(p.age),
      p: p.phone.trim(),
      b: p.branch,
      s: 'Новая',
      at: new Date().toISOString(),
    }
    writeLocal([item, ...list])
    return item
  },
}

// ---------- Режим с сервером ----------
// GET, PUT и DELETE через axios.
const remote = {
  list: () => http.get('/requests').then((r) => r.data),
  update: (id, patch) => http.put(`/requests/${id}`, patch).then((r) => r.data),
  remove: (id) => http.delete(`/requests/${id}`),
  // POST через fetch: гость не вошёл в систему, это обычная публичная форма.
  create: async (payload) => {
    const res = await fetch(`${API_URL}/requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw new Error(body.error ?? `HTTP ${res.status}`)
    }
    return res.json()
  },
}

const api = USE_SERVER ? remote : local

export const listRequests = () => api.list()
export const updateRequest = (id, patch) => api.update(id, patch)
export const deleteRequest = (id) => api.remove(id)
export const createRequest = (payload) => api.create(payload)
