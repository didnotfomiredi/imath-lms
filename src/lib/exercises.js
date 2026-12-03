// Генератор примеров и вопросов для демо. Позже примеры будут приходить с сервера (из PDF учителя).

export const TOPICS = ['Дроби', 'Уравнения', 'Проценты', 'Степени']

export function rng(seed) {
  let s = seed | 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashText(text) {
  let h = 0
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) | 0
  return Math.abs(h)
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a)
const reduce = (n, m) => {
  const g = gcd(n, m)
  const a = n / g
  const b = m / g
  return b === 1 ? String(a) : `${a}/${b}`
}

const GENERATORS = {
  Дроби: (r, R) => {
    const b = R(2, 6)
    const d = R(2, 6)
    const a = R(1, b - 1)
    const c = R(1, d - 1)
    const mul = r() < 0.4
    const n0 = mul ? a * c : a * d + c * b
    const m0 = b * d
    const ans = reduce(n0, m0)
    const how = mul
      ? `Умножаем числители и знаменатели: ${n0}/${m0}`
      : `Общий знаменатель ${m0}: ${a * d}/${m0} + ${c * b}/${m0} = ${n0}/${m0}`
    return { q: `{${a}/${b}} ${mul ? '×' : '+'} {${c}/${d}} = ?`, a: ans, s: `${how}. Сокращаем: ${ans}.` }
  },
  Уравнения: (r, R) => {
    const x = R(1, 12)
    const a = R(2, 9)
    const b = R(1, 20)
    return {
      q: `${a}x + ${b} = ${a * x + b}`,
      a: String(x),
      s: `Переносим ${b} вправо: ${a}x = ${a * x}. Делим на ${a}: x = ${x}.`,
    }
  },
  Проценты: (r, R) => {
    const p = [5, 10, 20, 25, 50][R(0, 4)]
    const n = R(2, 20) * 20
    const ans = (p * n) / 100
    return { q: `${p}% от ${n} = ?`, a: String(ans), s: `${p}% это ${p}/100. ${n} × ${p}/100 = ${ans}.` }
  },
  Степени: (r, R) => {
    if (r() < 0.35) {
      const q = R(2, 15)
      return { q: `√[${q * q}] = ?`, a: String(q), s: `${q} · ${q} = ${q * q}, значит корень равен ${q}.` }
    }
    const a = R(2, 9)
    const n = a <= 4 ? R(2, 3) : 2
    const parts = Array.from({ length: n }, () => a).join(' · ')
    return { q: `${a}^${n} = ?`, a: String(a ** n), s: `${parts} = ${a ** n}.` }
  },
}

export function buildExercises(topic, seed, count) {
  const r = rng(seed)
  const R = (a, b) => a + Math.floor(r() * (b - a + 1))
  return Array.from({ length: count }, () => GENERATORS[topic](r, R))
}

export function toNumber(text) {
  const s = String(text ?? '').trim().replace(',', '.').replace(/\s/g, '')
  const m = s.match(/^(-?\d+)\/(\d+)$/)
  if (m) return Number(m[1]) / Number(m[2])
  return s === '' ? NaN : parseFloat(s)
}

export const isCorrect = (user, answer) => Math.abs(toNumber(user) - toNumber(answer)) < 1e-6

// Четыре варианта ответа: верный и три похожих неверных, в случайном порядке.
export function makeOptions(answer, rand) {
  const v = toNumber(answer)
  let wrong
  if (answer.includes('/')) {
    const [n, m] = answer.split('/').map(Number)
    wrong = [`${n + 1}/${m}`, `${n}/${m + 1}`, `${m}/${n}`]
  } else {
    wrong = [String(v + 1), String(v - 1), String(v * 2 + 3)]
  }
  const list = [answer]
  wrong.forEach((w) => {
    if (!list.includes(w)) list.push(w)
  })
  let k = 2
  while (list.length < 4) {
    list.push(String(v + k))
    k += 1
  }
  return list.map((x) => ({ x, k: rand() })).sort((p, q) => p.k - q.k).map((o) => o.x)
}

export function buildQuiz(topic, seed, count) {
  const r = rng(seed)
  return buildExercises(topic, seed, count).map((e) => ({ q: e.q, a: e.a, o: makeOptions(e.a, r) }))
}
