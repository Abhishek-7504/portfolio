import { useEffect, useRef } from 'react'
import { profile } from '../data'
import { motionOn } from '../hooks/motion'
import ContractSheet from './ContractSheet'

export default function Hero() {
  const hero = useRef<HTMLElement>(null)
  const art = useRef<HTMLDivElement>(null)

  // Gentle parallax: the drawing drifts against the pointer (mouse/trackpad only).
  useEffect(() => {
    const h = hero.current
    const a = art.current
    if (!h || !a || !motionOn() || !matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const r = h.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      a.style.transform = `translate(${x * -14}px, ${y * -10}px) rotate(${x * 1.2}deg)`
    }
    const leave = () => { a.style.transform = '' }
    h.addEventListener('pointermove', move)
    h.addEventListener('pointerleave', leave)
    return () => {
      h.removeEventListener('pointermove', move)
      h.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <header className="band hero" id="top" ref={hero}>
      <div className="wrap">
        <div>
          <div className="role">{profile.role}</div>
          <h1>{profile.name}</h1>
          <p className="lede">{profile.summary}</p>
          <div className="cta">
            <a className="btn solid" href="#work">See my work</a>
            <a className="btn" href={profile.resume} target="_blank" rel="noopener">Résumé (PDF)</a>
            <a className="btn" href={profile.github} target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
        <div className="art" ref={art}>
          <ContractSheet />
          <ul className="notes">
            <li><b style={{ color: 'var(--red)' }}>Red:</b> tracked edits read from .docx, the redlining engine</li>
            <li><b style={{ color: 'var(--blue)' }}>Blue:</b> signer and witness signatures</li>
            <li><b style={{ color: 'var(--red)' }}>Seal:</b> sealed PDF with audit trail</li>
          </ul>
        </div>
      </div>
    </header>
  )
}
