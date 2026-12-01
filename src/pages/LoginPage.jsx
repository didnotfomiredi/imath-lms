import { Link } from 'react-router-dom'
import useApp from '../hooks/useApp.js'

// Заглушка. Единый вход LMS (роли: ученик, родитель, учитель, админ) сделаем следующим шагом.
export default function LoginPage() {
  const { t } = useApp()
  return (
    <div className="center-page">
      <div className="glass card narrow">
        <h2>{t.nav.login}</h2>
        <p className="muted">Единый вход LMS будет здесь.</p>
        <Link className="btn main" to="/">← I Math School</Link>
      </div>
    </div>
  )
}
