import { education, skills } from '../data'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <Reveal as="h2">Skills</Reveal>
        <div className="skills">
          {skills.map((s, n) => (
            <Reveal key={s.group} className="sk" delay={n}>
              <h4>{s.group}</h4>
              <p>{s.items}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="edu">
          <div>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
          </div>
          <p>{education.where}</p>
        </Reveal>
      </div>
    </section>
  )
}
