import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'

// Пускает на страницу только вошедшего пользователя нужной роли.
export default function ProtectedRoute({ role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />
  return <Outlet />
}
