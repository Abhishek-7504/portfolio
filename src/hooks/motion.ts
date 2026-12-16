import { useEffect, useRef, useState } from 'react'

// Motion is on only if the <head> script enabled it (IntersectionObserver present, no reduced-motion preference).
export const motionOn = () => document.documentElement.classList.contains('js')

/** True once the element has scrolled into view (fires once). Always true when motion is off. */
export function useInView<T extends Element>(margin = '0px 0px -8% 0px') {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(() => !motionOn())
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: margin, threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, margin])
  return [ref, seen] as const
}

/** Counts from 0 to `target` with an ease-out once `start` is true. */
export function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(() => (motionOn() ? 0 : target))
  useEffect(() => {
    if (!start || !motionOn()) {
      if (start) setValue(target)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / duration)
      setValue(target * (1 - (1 - k) ** 3))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [start, target, duration])
  return value
}
