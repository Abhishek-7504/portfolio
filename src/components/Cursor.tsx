import { useEffect, useRef } from 'react'
import { motionOn } from '../hooks/motion'

// Custom cursor: an accent dot that tracks the pointer exactly, and a ring that trails it smoothly.
// The ring grows over anything clickable and squeezes on press. Mouse/trackpad only, and off for reduced motion.

const CLICKABLE = 'a, button, [role="button"], label, summary, .intro-screen'

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!motionOn() || !matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement
    root.classList.add('cursor')
    const d = dot.current!
    const r = ring.current!
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0

    const loop = () => {
      rx += (x - rx) * 0.18 // ease the ring toward the pointer
      ry += (y - ry) * 0.18
      r.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX; y = e.clientY
      d.style.transform = `translate(${x}px, ${y}px)`
      root.classList.add('cursor-on')
      const hot = (e.target as Element | null)?.closest?.(CLICKABLE)
      root.classList.toggle('cursor-hot', !!hot)
    }
    const down = () => root.classList.add('cursor-down')
    const up = () => root.classList.remove('cursor-down')
    const leave = () => root.classList.remove('cursor-on')

    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down)
    addEventListener('pointerup', up)
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', down)
      removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave)
      root.classList.remove('cursor', 'cursor-on', 'cursor-hot', 'cursor-down')
    }
  }, [])

  return (
    <>
      <div className="cur-ring" ref={ring} aria-hidden="true"><i /></div>
      <div className="cur-dot" ref={dot} aria-hidden="true"><i /></div>
    </>
  )
}
