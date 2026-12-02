export const findStudent = (db, name) => db.students.find((s) => s.n === name)

export const attendance = (s) => {
  const v = Object.values(s.mk)
  return v.length ? Math.round((v.filter((x) => x !== 'a').length / v.length) * 100) : 0
}

export const payStatus = (s) =>
  s.l === 0
    ? { text: 'Оплата закончилась', tone: 'bad' }
    : s.l <= 2
      ? { text: 'Мало уроков', tone: 'warn' }
      : { text: 'Оплачено', tone: 'ok' }

export const scoreTone = (n) => (n >= 80 ? 'ok' : n >= 65 ? 'warn' : 'bad')

export const dueText = (a) => (a.dd === 0 ? 'сегодня' : a.dd === 1 ? 'до завтра' : `ещё ${a.dd} дн.`)

export const hwChip = (a) =>
  a.st === 'open'
    ? { text: dueText(a), tone: a.dd <= 1 ? 'warn' : 'blue' }
    : a.st === 'locked'
      ? { text: 'Закрыто 🔒', tone: 'bad' }
      : { text: `Сдано ${a.sc}/50`, tone: 'ok' }

export const teacherGroups = (db, teacher) =>
  db.groups.filter((g) => g.t === teacher).sort((a, b) => (a.tm < b.tm ? -1 : 1))

export const groupStudents = (db, groupName) => db.students.filter((s) => s.grp === groupName)

// Какие тесты видны ученику: выданные ему лично, его группе или всем.
export const testsFor = (db, s) =>
  db.tests.filter((t) => t.who === 'all' || t.who === s.grp || t.who === s.n)
