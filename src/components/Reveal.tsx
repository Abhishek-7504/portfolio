import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/motion'

type Props = { as?: ElementType; delay?: number; className?: string; children: ReactNode; id?: string }

/** Fades and lifts its children in when scrolled into view. `delay` staggers siblings. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, id }: Props) {
  const [ref, seen] = useInView<HTMLElement>()
  const style = { '--d': `${Math.min(delay, 6) * 0.08}s` } as CSSProperties
  return (
    <Tag ref={ref} id={id} style={style} className={`rv ${seen ? 'in' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  )
}
