import type { CSSProperties } from 'react'
import { education } from '../data'
import { skillGroups, type Glyph, type Skill } from '../skills'
import Reveal from './Reveal'

// Line icons for skills that are concepts rather than brands (24px grid, drawn with currentColor).
const glyphs: Record<Glyph, string> = {
  api: 'M8 4C5 4 6 10 3 12c3 2 2 8 5 8M16 4c3 0 2 6 5 8-3 2-2 8-5 8',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  prompt: 'M4 5h16v11H9l-5 4V5Zm4 4h8M8 12h5',
  agents: 'M12 5a2 2 0 1 0 0 .01M5 18a2 2 0 1 0 0 .01M19 18a2 2 0 1 0 0 .01M12 7v4m0 0-6 5.5M12 11l6 5.5',
  ocr: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9h8M8 12h8M8 15h5',
  vectors: 'M4 20 20 4M4 20l5-12M4 20l13-4M6 6a1 1 0 1 0 0 .01M18 19a1 1 0 1 0 0 .01',
}

// White or black mark, whichever reads better on the brand colour (WCAG relative luminance).
function inkOn(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return (1.05) / (L + 0.05) >= (L + 0.05) / 0.05 ? '#ffffff' : '#0a0a0a'
}

function Logo({ s }: { s: Skill }) {
  if (s.brand) {
    const style = { '--tile': `#${s.brand.hex}`, '--mark': inkOn(s.brand.hex) } as CSSProperties
    return <span className="tile" style={style}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.brand.path} /></svg></span>
  }
  if (s.badge) {
    const style = { '--tile': `#${s.badge.hex}`, '--mark': inkOn(s.badge.hex) } as CSSProperties
    return <span className="tile" style={style}><b>{s.badge.text}</b></span>
  }
  return (
    <span className="tile glyph">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={glyphs[s.glyph ?? 'api']} /></svg>
    </span>
  )
}

export default function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <Reveal as="h2">Skills</Reveal>
        <Reveal as="p" className="lede" delay={1}>The tools I build with at work and in my own projects.</Reveal>
        <div className="sk-grid">
          {skillGroups.map((g, n) => (
            <Reveal key={g.group} className="sk-card" delay={n}>
              <header>
                <h3>{g.group}</h3>
                <span>{g.blurb}</span>
              </header>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name} className="chip">
                    <Logo s={s} />
                    <span className="nm">{s.name}{s.note && <small>{s.note}</small>}</span>
                  </li>
                ))}
              </ul>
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
