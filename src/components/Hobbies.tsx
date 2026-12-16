import { hobbies } from '../data'
import Doodle from './Doodle'
import Reveal from './Reveal'

export default function Hobbies() {
  return (
    <section className="band hob" id="hobbies">
      <div className="wrap">
        <Reveal as="h2">Hobbies</Reveal>
        <Reveal as="p" className="lede" delay={1}>What I'm up to away from the keyboard (and a little at it). Click an icon.</Reveal>
        <div className="hob-grid">
          {hobbies.map((h, n) => (
            <Reveal key={h.name} className="hob-card" delay={n}>
              <Doodle name={h.doodle} label={h.name} />
              <div>
                <h3>{h.name}</h3>
                <p>{h.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
