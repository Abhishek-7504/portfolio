import { figures, type Figure } from '../data'
import { useCountUp, useInView } from '../hooks/motion'

const fmt = (v: number, d: number) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

function Fig({ f, n }: { f: Figure; n: number }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  const v = useCountUp(f.value, seen)
  const [pre, arrow] = f.prefix ? f.prefix.split('→') : []
  return (
    <div ref={ref} className={`fig rv ${seen ? 'in' : ''}`} style={{ '--d': `${n * 0.08}s` } as React.CSSProperties}>
      <b aria-label={`${f.prefix ?? ''}${fmt(f.value, f.decimals)}${f.suffix ?? ''}`}>
        {f.prefix && <>{pre}<span>→</span>{arrow}</>}
        {fmt(v, f.decimals)}
        {f.suffix && <span>{f.suffix}</span>}
      </b>
      <p>{f.label}</p>
    </div>
  )
}

export default function Figures() {
  return (
    <section className="band figs" aria-label="Results">
      <div className="wrap">
        {figures.map((f, n) => <Fig key={f.label} f={f} n={n} />)}
      </div>
    </section>
  )
}
