import { useOutletContext } from 'react-router-dom'
import { Bar, Chip, Page } from '../../components/ui.jsx'
import useStore from '../../store/useStore.js'
import useToast from '../../toast/useToast.js'
import { fmt } from '../../lib/constants.js'
import { payStatus } from '../../lib/selectors.js'

const REQUISITES = 'I Math School, Юнусабад, ул. Амира Темура, 12 (реквизиты в макете)'

export default function ParentPayments() {
  const { kid: k } = useOutletContext()
  const { db } = useStore()
  const toast = useToast()
  const pay = payStatus(k)
  const history = db.payments.filter((p) => p.n === k.n)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(REQUISITES)
      toast('Реквизиты скопированы')
    } catch {
      toast('Не удалось скопировать, выделите вручную')
    }
  }

  return (
    <Page title="Оплата" sub={k.n}>
      <div className="grid6">
        <article className="glass c s3">
          <h3>Баланс уроков</h3>
          <div className="big">{k.l} <small>из 8</small></div>
          <Bar value={(k.l / 8) * 100} />
          <Chip tone={pay.tone}>{k.l <= 2 ? 'Пора оплатить' : pay.text}</Chip>
        </article>
        <article className="glass c s3">
          <h3>Как оплатить</h3>
          <p className="muted">Платить на сайте нельзя. Оплату принимает администратор вашего филиала.</p>
          <p className="mt"><b>Юнусабад</b><br /><span className="muted">ул. Амира Темура, 12 · +998 90 000-00-00</span></p>
          <div className="row mt"><button type="button" className="btn" onClick={copy}>Скопировать реквизиты</button></div>
        </article>
        <article className="glass c s6">
          <h3>История платежей</h3>
          {history.length === 0 && <p className="muted">Платежей пока нет.</p>}
          {history.map((p, i) => (
            <div className="li" key={i}>
              <div className="t"><b>{fmt(p.sum)} сум</b><small>{p.d} · {p.lessons} ур. · {p.by}</small></div>
              <Chip tone="ok">Оплачено</Chip>
            </div>
          ))}
        </article>
      </div>
    </Page>
  )
}
