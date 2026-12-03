import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const PORT = process.env.PORT || 3001
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data.json')
const STATUSES = ['Новая', 'Связались', 'Записан']

// Всё хранится в одном файле data.json. Позже его можно заменить настоящей базой данных.
let data = {
  version: 0, // растёт при каждом сохранении общих данных
  db: null, // общие данные школы (ученики, группы, оплата и т. д.), их хранит и меняет клиент
  nextId: 100,
  requests: [], // заявки с гостевого сайта: отдельный ресурс с полным CRUD
}

async function load() {
  if (existsSync(FILE)) {
    data = { ...data, ...JSON.parse(await readFile(FILE, 'utf8')) }
  }
  if (data.requests.length === 0) {
    const now = Date.now()
    data.requests = [
      { id: 1, n: 'Лола Эргашева', c: '7 класс', a: 13, p: '+998 90 123-45-67', b: 'Юнусабад', s: 'Новая', at: new Date(now - 3600e3).toISOString() },
      { id: 2, n: 'Жасур Каримов', c: '10 класс', a: 16, p: '+998 93 555-12-00', b: 'Юнусабад', s: 'Новая', at: new Date(now - 26 * 3600e3).toISOString() },
      { id: 3, n: 'Мадиёр Саидов', c: '9 класс', a: 15, p: '+998 97 700-30-30', b: 'Юнусабад', s: 'Связались', at: new Date(now - 96 * 3600e3).toISOString() },
    ]
    persist()
  }
}

let writing = Promise.resolve()
function persist() {
  writing = writing.then(() => writeFile(FILE, JSON.stringify(data, null, 2))).catch(console.error)
}

const clean = (v, max = 60) => String(v ?? '').trim().slice(0, max)

function validateRequest(body) {
  const name = clean(body.name)
  const surname = clean(body.surname)
  const grade = Number(body.grade)
  const age = Number(body.age)
  const phone = clean(body.phone, 30)
  if (!name || !surname) return { error: 'Укажите имя и фамилию' }
  if (!Number.isInteger(grade) || grade < 1 || grade > 11) return { error: 'Класс от 1 до 11' }
  if (!Number.isInteger(age) || age < 5 || age > 19) return { error: 'Возраст от 5 до 19' }
  if (phone.replace(/\D/g, '').length < 9) return { error: 'Проверьте номер телефона' }
  return { value: { name, surname, grade, age, phone, branch: clean(body.branch) } }
}

const app = express()
// Разрешённые сайты: локальный запуск и адреса из переменной CLIENT_ORIGIN (через запятую),
// например CLIENT_ORIGIN=https://imath-lms.vercel.app
const ORIGINS = [
  /^http:\/\/localhost:\d+$/,
  /^http:\/\/127\.0\.0\.1:\d+$/,
  ...(process.env.CLIENT_ORIGIN ?? '').split(',').map((o) => o.trim().replace(/\/$/, '')).filter(Boolean),
]
app.use(cors({ origin: ORIGINS }))
app.use(express.json({ limit: '2mb' }))

app.get('/api/health', (req, res) => res.json({ ok: true }))

// Общие данные школы: клиент забирает их целиком и сохраняет целиком.
app.get('/api/db', (req, res) => res.json({ db: data.db, version: data.version }))

app.put('/api/db', (req, res) => {
  const { db } = req.body ?? {}
  if (!db || typeof db !== 'object' || Array.isArray(db)) {
    return res.status(400).json({ error: 'Ожидается объект db' })
  }
  data.db = db
  data.version += 1
  persist()
  return res.json({ version: data.version })
})

// Заявки с сайта: GET (список), POST (создать), PUT (изменить статус), DELETE (удалить).
app.get('/api/requests', (req, res) => res.json(data.requests))

app.post('/api/requests', (req, res) => {
  const { error, value } = validateRequest(req.body ?? {})
  if (error) return res.status(400).json({ error })
  const item = {
    id: data.nextId++,
    n: `${value.name} ${value.surname}`,
    c: `${value.grade} класс`,
    a: value.age,
    p: value.phone,
    b: value.branch,
    s: 'Новая',
    at: new Date().toISOString(),
  }
  data.requests.unshift(item)
  persist()
  return res.status(201).json(item)
})

app.put('/api/requests/:id', (req, res) => {
  const item = data.requests.find((r) => r.id === Number(req.params.id))
  if (!item) return res.status(404).json({ error: 'Заявка не найдена' })
  if (req.body?.s !== undefined) {
    if (!STATUSES.includes(req.body.s)) return res.status(400).json({ error: 'Неизвестный статус' })
    item.s = req.body.s
  }
  persist()
  return res.json(item)
})

app.delete('/api/requests/:id', (req, res) => {
  const index = data.requests.findIndex((r) => r.id === Number(req.params.id))
  if (index === -1) return res.status(404).json({ error: 'Заявка не найдена' })
  data.requests.splice(index, 1)
  persist()
  return res.status(204).end()
})

app.use((req, res) => res.status(404).json({ error: 'Не найдено' }))

load().then(() => {
  app.listen(PORT, () => console.log(`Сервер I Math School: http://localhost:${PORT}/api/health`))
})
