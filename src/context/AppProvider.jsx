import { useEffect, useMemo, useState } from 'react'
import { AppContext } from './appContext.js'
import { translations } from '../i18n/translations.js'

const read = (key, fallback, allowed) => {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value) ? value : fallback
  } catch {
    return fallback
  }
}

export default function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => read('ims-theme', 'dark', ['dark', 'light']))
  const [lang, setLang] = useState(() => read('ims-lang', 'ru', ['ru', 'uz', 'en']))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = lang
    try {
      localStorage.setItem('ims-theme', theme)
      localStorage.setItem('ims-lang', lang)
    } catch {
      /* хранилище недоступно, ничего страшного */
    }
  }, [theme, lang])

  const value = useMemo(
    () => ({ theme, setTheme, lang, setLang, t: translations[lang] }),
    [theme, lang],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
