import { profile } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <Reveal as="h2">Let's talk</Reveal>
        <Reveal as="p" delay={1}>
          I'm open to full-stack, backend and applied-AI engineering roles. The quickest way to reach me is email or LinkedIn.
        </Reveal>
        <Reveal className="row" delay={2}>
          <a className="btn solid" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener">GitHub</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener">Résumé</a>
        </Reveal>
        <Reveal className="mail" delay={3}>{profile.email}</Reveal>
      </div>
    </section>
  )
}
