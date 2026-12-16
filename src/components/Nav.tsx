import { useEffect, useRef, useState } from 'react'
import { navLinks, profile } from '../data'
import ModeToggle from './ModeToggle'

export default function Nav() {
  const bar = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('')

  // Scroll progress bar: written straight to the DOM in a rAF so scrolling never re-renders React.
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const h = document.documentElement
        const k = h.scrollTop / (h.scrollHeight - h.clientHeight || 1)
        if (bar.current) bar.current.style.transform = `scaleX(${k})`
        ticking = false
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // Scroll spy: the section crossing the middle of the screen is the active one.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) spy.observe(el)
    })
    return () => spy.disconnect()
  }, [])

  return (
    <nav aria-label="Main">
      <div id="bar" ref={bar} />
      <div className="wrap">
        <a className="me" href="#top">{profile.name}</a>
        <div className="links">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={`${l.hideOnPhone ? 'opt' : ''} ${active === l.id ? 'on' : ''}`.trim()}
               aria-current={active === l.id ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </div>
        <ModeToggle />
      </div>
    </nav>
  )
}
