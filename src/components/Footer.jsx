import useApp from '../hooks/useApp.js'

export default function Footer() {
  const { t } = useApp()
  const f = t.footer

  return (
    <footer>
      <div className="wrap">
        <div className="glass foot">
          <div>
            <div className="logo">I Math School</div>
            <p>{f.about}</p>
            <a className="btn main" href="#sign">{f.cta}</a>
          </div>
          <div>
            <h4>{f.contacts}</h4>
            <p>+998 90 000-00-00</p>
            <p>hello@imath.school</p>
            <p>{f.hours}</p>
          </div>
          <div>
            <h4>{f.socials}</h4>
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer">Telegram</a>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
        </div>
        <p className="copy">{f.copy}</p>
      </div>
    </footer>
  )
}
