// Рисует формулы из простой записи: {1/2} дробь, x^2 степень, √[16] корень.
const TOKEN = /\{([^{}/]+)\/([^{}/]+)\}|√\[([^\]]+)\]|\^(\d+)/g

export default function Formula({ text }) {
  const out = []
  const re = new RegExp(TOKEN.source, 'g')
  let last = 0
  let key = 0
  let m = re.exec(text)
  while (m !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1] !== undefined) {
      out.push(<span className="fr" key={key++}><i>{m[1]}</i><i>{m[2]}</i></span>)
    } else if (m[3] !== undefined) {
      out.push(<span className="rt" key={key++}>√<span>{m[3]}</span></span>)
    } else {
      out.push(<sup key={key++}>{m[4]}</sup>)
    }
    last = re.lastIndex
    m = re.exec(text)
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}
