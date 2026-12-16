import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data'

// Opening screen, once per browser session: the name rises letter by letter, a pen stroke signs
// under it, a dot stamps, then the curtain lifts and the hero's own animation starts.
// Click, any key, or "Skip intro" lifts it early. Off for reduced motion (see index.html).

const HOLD_MS = 2300 // when the curtain starts to lift
const LIFT_MS = 850 // matches .intro-screen.out animation

export default function Intro() {
  const [phase, setPhase] = useState<'off' | 'on' | 'out'>(() =>
    document.documentElement.classList.contains('intro') ? 'on' : 'off',
  )
  const lifted = useRef(false)

  const lift = useCallback(() => {
    if (lifted.current) return
    lifted.current = true
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* private mode */ }
    document.documentElement.classList.remove('intro') // hero animation starts as the curtain lifts
    setPhase('out')
  }, [])

  useEffect(() => {
    if (phase === 'on') {
      const t = setTimeout(lift, HOLD_MS)
      const key = () => lift()
      addEventListener('keydown', key)
      return () => { clearTimeout(t); removeEventListener('keydown', key) }
    }
    if (phase === 'out') {
      const t = setTimeout(() => setPhase('off'), LIFT_MS)
      return () => clearTimeout(t)
    }
  }, [phase, lift])

  if (phase === 'off') return null
  const letters = [...profile.name]

  return (
    <div className={`intro-screen ${phase === 'out' ? 'out' : ''}`} onClick={lift}>
      <div className="in-wrap">
        <h1 aria-label={profile.name}>
          {letters.map((ch, i) => (
            <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>{ch === ' ' ? ' ' : ch}</span>
          ))}
        </h1>
        <svg className="pen" viewBox="0 0 640 60" aria-hidden="true">
          <path pathLength={1} d="M20 34 C 90 10, 150 52, 230 30 S 360 14, 430 34 S 560 44, 600 22" />
          <circle className="dot" cx="616" cy="20" r="7" />
        </svg>
        <p>{profile.role}</p>
      </div>
      <button type="button" className="skip" onClick={(e) => { e.stopPropagation(); lift() }}>Skip intro</button>
    </div>
  )
}
