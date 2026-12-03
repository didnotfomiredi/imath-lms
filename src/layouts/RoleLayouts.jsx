import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import CabinetLayout from './CabinetLayout.jsx'
import useAuth from '../auth/useAuth.js'
import useStore from '../store/useStore.js'
import useRequests from '../hooks/useRequests.js'

const STUDENT = [
  { to: '/student', icon: '⌂', label: 'Главная', end: true },
  { to: '/student/homework', icon: '✎', label: 'Задания' },
  { to: '/student/tests', icon: '✓', label: 'Тесты' },
  { to: '/student/materials', icon: '▤', label: 'Материалы' },
]
const PARENT = [
  { to: '/parent', icon: '⌂', label: 'Обзор', end: true },
  { to: '/parent/performance', icon: '↗', label: 'Успеваемость' },
  { to: '/parent/lessons', icon: '▦', label: 'Занятия' },
  { to: '/parent/payments', icon: '$', label: 'Оплата' },
  { to: '/parent/chat', icon: '✉', label: 'Связь' },
]
const TEACHER = [
  { to: '/teacher', icon: '⌂', label: 'Главная', end: true },
  { to: '/teacher/students', icon: '☺', label: 'Ученики' },
  { to: '/teacher/homework', icon: '✎', label: 'Задания' },
  { to: '/teacher/tests', icon: '✓', label: 'Тесты' },
  { to: '/teacher/materials', icon: '▤', label: 'Материалы' },
]
const ADMIN = [
  { to: '/admin', icon: '⌂', label: 'Обзор', end: true },
  { to: '/admin/payments', icon: '$', label: 'Оплата' },
  { to: '/admin/people', icon: '☺', label: 'Люди' },
  { to: '/admin/requests', icon: '✉', label: 'Заявки' },
]

export function StudentLayout() {
  const { user } = useAuth()
  const { db } = useStore()
  const me = db.students.find((s) => s.n === user.name)
  const open = me ? me.hw.filter((a) => a.st === 'open').length : 0
  return <CabinetLayout items={STUDENT} badges={{ '/student/homework': open }} />
}

export function ParentLayout() {
  const { user } = useAuth()
  const { db } = useStore()
  const kids = db.students.filter((s) => s.par === user.name)
  const [picked, setPicked] = useState(null)
  const kid = kids.find((k) => k.n === picked) ?? kids[0]
  const alerts = kid ? kid.hw.filter((a) => a.st !== 'checked').length + (kid.l <= 2 ? 1 : 0) : 0

  if (!kid) {
    return (
      <CabinetLayout items={PARENT}>
        <p className="muted">К вашему аккаунту пока не привязан ни один ребёнок. Обратитесь к администратору.</p>
      </CabinetLayout>
    )
  }
  return (
    <CabinetLayout items={PARENT} badges={{ '/parent': alerts }}>
      <div className="seg kids" role="group" aria-label="Ребёнок">
        {kids.map((k) => (
          <button key={k.n} type="button" aria-pressed={k.n === kid.n} onClick={() => setPicked(k.n)}>
            {k.n.split(' ')[0]}
          </button>
        ))}
      </div>
      <Outlet context={{ kid }} />
    </CabinetLayout>
  )
}

export function TeacherLayout() {
  const { db } = useStore()
  const locked = db.students.filter((s) => s.hw.some((a) => a.st === 'locked')).length
  return <CabinetLayout items={TEACHER} badges={{ '/teacher/students': locked }} />
}

export function AdminLayout() {
  const { db } = useStore()
  const debt = db.students.filter((s) => s.l <= 2).length
  const { items } = useRequests()
  const fresh = items.filter((r) => r.s === 'Новая').length
  return <CabinetLayout items={ADMIN} badges={{ '/admin/payments': debt, '/admin/requests': fresh }} />
}
