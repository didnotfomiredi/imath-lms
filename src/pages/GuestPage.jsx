import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Section from '../components/Section.jsx'
import Counter from '../components/Counter.jsx'
import ConsultForm from '../components/ConsultForm.jsx'
import Footer from '../components/Footer.jsx'
import useApp from '../hooks/useApp.js'
import useInView from '../hooks/useInView.js'

function ResultRow({ item }) {
  const [ref, seen] = useInView()
  return (
    <div className="li" ref={ref}>
      <div className="t">
        <b>{item.n}</b>
        <small>{item.c}</small>
      </div>
      <div className="bar"><i style={{ width: seen ? `${item.score}%` : 0 }} /></div>
      <b className="score">{item.score}%</b>
    </div>
  )
}

export default function GuestPage() {
  const { t } = useApp()
  const [branch, setBranch] = useState('')

  return (
    <>
      <Navbar />
      <main id="top">
        <div className="wrap">
          <header className="hero">
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="row">
              <a className="btn main" href="#sign">{t.hero.cta}</a>
              <a className="btn" href="#learn">{t.hero.more}</a>
            </div>
          </header>

          <Section id="learn" title={t.learn.title} sub={t.learn.sub}>
            <div className="grid g4">
              {t.learn.items.map((it) => (
                <article className="glass card" key={it.t}>
                  <div className="ic">{it.icon}</div>
                  <h3>{it.t}</h3>
                  <p>{it.p}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="results" title={t.results.title} sub={t.results.sub}>
            <div className="glass card res">
              {t.results.items.map((it) => (
                <ResultRow key={it.n} item={it} />
              ))}
            </div>
          </Section>

          <Section title={t.prof.title} sub={t.prof.sub}>
            <div className="prof">
              {t.prof.items.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </Section>

          <Section>
            <div className="grid g4">
              {t.stats.map((s) => (
                <div className="glass stat" key={s.label}>
                  <Counter to={s.to} suffix={s.suffix} />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title={t.reviews.title} sub={t.reviews.sub}>
            <div className="grid g3">
              {t.reviews.items.map((r) => (
                <article className="glass card rev" key={r.who}>
                  <p>{r.p}</p>
                  <span>{r.who}</span>
                </article>
              ))}
            </div>
          </Section>

          <Section>
            <div className="glass about">
              <div>
                <h2>{t.about.title}</h2>
                <p className="muted">{t.about.p}</p>
              </div>
              <ul>
                {t.about.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Section>

          <Section id="sign" title={t.sign.title} sub={t.sign.sub} center>
            <ConsultForm branch={branch} onBranch={setBranch} />
          </Section>

          <Section id="teachers" title={t.teachers.title} sub={t.teachers.sub}>
            <div className="grid g4">
              {t.teachers.items.map((p) => (
                <article className="glass card" key={p.n}>
                  <div className="av">{p.i}</div>
                  <h3>{p.n}</h3>
                  <p>{p.r}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="branches" title={t.branches.title} sub={t.branches.sub}>
            <div className="grid g3">
              {t.branches.items.map((b, i) => (
                <button
                  key={b.n}
                  type="button"
                  className="glass br"
                  aria-pressed={branch === String(i)}
                  onClick={() => setBranch(String(i))}
                >
                  <h3>{b.n}</h3>
                  <p>{b.a}</p>
                  <p>{b.h}</p>
                </button>
              ))}
            </div>
          </Section>

          <Section id="faq" title={t.faq.title}>
            <div className="faq">
              {t.faq.items.map((f) => (
                <details className="glass" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  )
}
