import { useState } from 'react'
import { flushSync } from 'react-dom'

type Mode = 'light' | 'dark'
const THEME_COLOR: Record<Mode, string> = { light: '#04503a', dark: '#06382a' }

const current = (): Mode => (document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light')

function setMode(m: Mode) {
  const root = document.documentElement
  if (m === 'dark') root.dataset.mode = 'dark'
  else delete root.dataset.mode
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[m])
  try { localStorage.setItem('mode', m) } catch { /* private mode */ }
}

// Light / dark switch. Where the browser supports View Transitions, the new theme spreads
// out in a circle from the button; otherwise (or with reduced motion) it switches instantly.
export default function ModeToggle() {
  const [mode, setState] = useState<Mode>(current)

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Mode = mode === 'dark' ? 'light' : 'dark'
    const apply = () => flushSync(() => { setMode(next); setState(next) })
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || calm) return apply()

    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  const dark = mode === 'dark'
  return (
    <button type="button" id="mode-toggle" className="mode" onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
      {dark ? (
        // sun
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // moon
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        </svg>
      )}
    </button>
  )
}
