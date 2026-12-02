import { Link } from 'react-router-dom'
import useApp from '../hooks/useApp.js'

const LANGS = ['ru', 'uz', 'en']
const LINKS = ['learn', 'results', 'teachers', 'branches', 'faq']

export default function Navbar() {
  const { t, theme, setTheme, lang, setLang } = useApp()

  return (
    <nav className="glass nav" aria-label="Main">
      <a className="logo" href="#top">I Math School</a>
      <div className="links">
        {LINKS.map((key) => (
          <a key={key} href={`#${key}`}>{t.nav[key]}</a>
        ))}
      </div>
      <div className="tools">
        <div className="seg" role="group" aria-label="Language">
          {LANGS.map((code) => (
            <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Theme">
          {['dark', 'light'].map((mode) => (
            <button key={mode} type="button" aria-pressed={theme === mode} onClick={() => setTheme(mode)}>
              {t.nav[mode]}
            </button>
          ))}
        </div>
        <Link className="btn login" to="/login">{t.nav.login}</Link>
      </div>
    </nav>
  )
}
