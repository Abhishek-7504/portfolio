import { company, roles } from '../data'
import Reveal from './Reveal'

export default function Work() {
  return (
    <section className="band" id="work">
      <div className="wrap">
        <Reveal as="h2">Work</Reveal>
        <Reveal as="p" className="lede" delay={1}>
          I started as an intern and now own features end to end, from data model and API to UI, audit trail and production rollout.
        </Reveal>

        <Reveal className="co">
          <h3>{company.name}</h3>
          <span className="meta">{company.meta}</span>
        </Reveal>

        <div className="roles">
          {roles.map((r) => (
            <div key={r.title}>
              <Reveal className="roleh"><h3>{r.title}</h3><span>{r.dates}</span></Reveal>
              {r.items.map((it, n) => (
                <Reveal key={it.title} className="item" delay={n}>
                  <h4>{it.title}</h4>
                  <p>{it.body}</p>
                  {it.tag && <span className="tag">{it.tag}</span>}
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
