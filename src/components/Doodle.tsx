import { useRef, type CSSProperties, type ReactNode } from 'react'

// Small illustrated icons that act out what they show when clicked: the batsman hits a six, the
// heart beats, the motorbike's wheels spin. Drawn in SVG with the site's colours; motion is CSS
// (styles.css, "doodles"), started by adding the `play` class. Off for reduced motion.

export type DoodleName =
  | 'agents' | 'house-tag' | 'dumbbell' | 'pdf' | 'mic' | 'batsman' | 'heart' | 'clusters' | 'house-price'
  | 'kettlebell' | 'code' | 'football' | 'shuttle' | 'mountain' | 'bike'

const v = (o: Record<string, string | number>) => o as CSSProperties

const art: Record<DoodleName, ReactNode> = {
  // SmartMeet: three agents pass messages, then the follow-up email pops out
  agents: (
    <>
      <path className="edge" pathLength={1} d="M32 16 L15 45" />
      <path className="edge e2" pathLength={1} d="M32 16 L49 45" />
      <path className="edge e3" pathLength={1} d="M15 45 L49 45" />
      <circle className="node" cx="32" cy="14" r="6" fill="var(--blue)" stroke="none" />
      <circle className="node n2" cx="14" cy="46" r="6" fill="var(--red)" stroke="none" />
      <circle className="node n3" cx="50" cy="46" r="6" fill="var(--ink)" stroke="none" />
      <g className="mail">
        <rect x="25" y="27" width="14" height="10" rx="1.5" fill="var(--paper)" />
        <path d="M25 28 L32 33 L39 28" />
      </g>
    </>
  ),
  // Address classifier: the label tag swings and gets a check
  'house-tag': (
    <>
      <path d="M10 30 L30 13 L50 30" />
      <rect x="15" y="29" width="30" height="23" fill="var(--tint)" />
      <rect x="26" y="39" width="8" height="13" fill="var(--blue)" stroke="none" />
      <g className="tag">
        <path d="M46 20 L52 30" strokeWidth="1.6" />
        <rect x="46" y="30" width="14" height="10" rx="2" fill="var(--red)" stroke="none" />
        <path className="tick" pathLength={1} d="M49 35 L52 38 L57 32" stroke="var(--paper)" strokeWidth="2" />
      </g>
    </>
  ),
  // Workout tracker: the dumbbell gets lifted
  dumbbell: (
    <>
      <path d="M8 56 H56" stroke="var(--line)" />
      <g className="db">
        <rect x="18" y="30" width="28" height="4" rx="2" fill="var(--ink)" stroke="none" />
        <rect x="12" y="22" width="7" height="20" rx="2" fill="var(--blue)" stroke="none" />
        <rect x="45" y="22" width="7" height="20" rx="2" fill="var(--blue)" stroke="none" />
        <rect x="7" y="26" width="5" height="12" rx="1.5" fill="var(--blue)" stroke="none" />
        <rect x="52" y="26" width="5" height="12" rx="1.5" fill="var(--blue)" stroke="none" />
      </g>
    </>
  ),
  // PDF summariser: the lines squeeze into one highlighted summary
  pdf: (
    <>
      <path d="M17 8 H40 L48 16 V54 H17 Z" fill="var(--paper)" />
      <path d="M40 8 V16 H48" />
      {[18, 24, 30, 36, 42].map((y, i) => (
        <rect key={y} className="pl" x="22" y={y} width={i === 4 ? 14 : 21} height="3" rx="1.5" fill="var(--line)" stroke="none" style={v({ '--dy': `${30 - y}px` })} />
      ))}
      <rect className="sum" x="22" y="29" width="21" height="5" rx="2.5" fill="var(--red)" stroke="none" />
      <path className="spark" d="M52 6 v6 M49 9 h6" stroke="var(--red)" strokeWidth="2" />
    </>
  ),
  // Speech-to-text: sound waves ripple out from the mic
  mic: (
    <>
      <rect x="26" y="10" width="12" height="24" rx="6" fill="var(--blue)" stroke="none" />
      <path d="M20 28 a12 12 0 0 0 24 0 M32 40 V48 M24 48 H40" />
      <path className="w w1" d="M47 22 a9 9 0 0 1 0 14 M17 22 a9 9 0 0 0 0 14" stroke="var(--red)" />
      <path className="w w2" d="M52 17 a16 16 0 0 1 0 24 M12 17 a16 16 0 0 0 0 24" stroke="var(--red)" />
    </>
  ),
  // IPL analysis: the batsman swings and hits a six
  batsman: (
    <>
      <path d="M6 56 H58" stroke="var(--line)" />
      <circle cx="24" cy="14" r="5" fill="var(--blue)" stroke="none" />
      <path d="M24 19 L22 35 M22 35 L16 52 M22 35 L29 52 M23 24 L32 28" />
      <rect className="bat" x="31" y="27" width="5" height="21" rx="2" fill="var(--red)" stroke="none" />
      <circle className="ball" cx="56" cy="46" r="3" fill="var(--ink)" stroke="none" />
      <text className="six" x="50" y="16" fontSize="14" fontWeight="700" fill="var(--red)" stroke="none">6</text>
    </>
  ),
  // Heart disease model: the heart beats and the trace redraws
  heart: (
    <>
      <path className="beat" d="M32 54 C12 40 6 27 14 18 C21 11 29 13 32 20 C35 13 43 11 50 18 C58 27 52 40 32 54 Z" fill="var(--red)" stroke="none" />
      <path className="ecg" pathLength={1} d="M8 34 H20 L24 26 L28 42 L32 28 L35 34 H56" stroke="var(--paper)" strokeWidth="2.6" />
    </>
  ),
  // Customer segmentation: scattered customers gather into clusters
  clusters: (
    <>
      <circle className="ring" cx="18" cy="20" r="11" stroke="var(--blue)" strokeDasharray="3 3" />
      <circle className="ring" cx="46" cy="22" r="11" stroke="var(--red)" strokeDasharray="3 3" />
      <circle className="ring" cx="32" cy="46" r="11" stroke="var(--ink)" strokeDasharray="3 3" />
      {([
        [40, 44, 18, 20, 'var(--blue)'], [10, 38, 18, 20, 'var(--blue)'], [30, 10, 18, 20, 'var(--blue)'],
        [16, 52, 46, 22, 'var(--red)'], [54, 40, 46, 22, 'var(--red)'], [24, 28, 46, 22, 'var(--red)'],
        [50, 10, 32, 46, 'var(--ink)'], [8, 14, 32, 46, 'var(--ink)'], [44, 32, 32, 46, 'var(--ink)'],
      ] as const).map(([x, y, cx, cy, c], i) => {
        const ox = [-4, 3, 0][i % 3], oy = [2, 1, -4][i % 3]
        return <circle key={i} className="dot" cx={x} cy={y} r="3.4" fill={c} stroke="none" style={v({ '--tx': `${cx + ox - x}px`, '--ty': `${cy + oy - y}px` })} />
      })}
    </>
  ),
  // House price model: the bars grow and the trend shoots up
  'house-price': (
    <>
      <path d="M6 34 L17 25 L28 34" />
      <rect x="9" y="33" width="16" height="15" fill="var(--tint)" />
      <path d="M6 52 H58" stroke="var(--line)" />
      <rect className="bar" x="33" y="40" width="6" height="12" rx="1.5" fill="var(--blue)" stroke="none" />
      <rect className="bar b2" x="42" y="31" width="6" height="21" rx="1.5" fill="var(--blue)" stroke="none" />
      <rect className="bar b3" x="51" y="20" width="6" height="32" rx="1.5" fill="var(--blue)" stroke="none" />
      <path className="arr" pathLength={1} d="M31 30 L54 9 M47 9 H54 V16" stroke="var(--red)" strokeWidth="2.8" />
    </>
  ),

  // ---- hobbies ----
  kettlebell: (
    <g className="kb">
      <path d="M24 24 a8 8 0 0 1 16 0" strokeWidth="4.5" />
      <circle cx="32" cy="38" r="14" fill="var(--blue)" stroke="none" />
      <rect x="27" y="34" width="10" height="6" rx="2" fill="var(--paper)" stroke="none" opacity=".35" />
    </g>
  ),
  code: (
    <>
      <path className="lb" d="M22 20 L11 32 L22 44" stroke="var(--blue)" strokeWidth="3.2" />
      <path className="rb" d="M42 20 L53 32 L42 44" stroke="var(--blue)" strokeWidth="3.2" />
      <path className="ok" pathLength={1} d="M26 33 L30 38 L39 26" stroke="var(--red)" strokeWidth="3.4" />
    </>
  ),
  football: (
    <>
      <ellipse className="shadow" cx="32" cy="57" rx="12" ry="2.5" fill="var(--line)" stroke="none" />
      <g className="ball">
        <circle cx="32" cy="32" r="18" fill="var(--paper)" />
        <path d="M32 24 L39 29 L36.5 37 H27.5 L25 29 Z" fill="var(--ink)" stroke="none" />
        <path d="M32 24 V15 M39 29 L47 26 M36.5 37 L41 45 M27.5 37 L23 45 M25 29 L17 26" strokeWidth="1.8" />
      </g>
    </>
  ),
  shuttle: (
    <g className="sh">
      <path d="M26 41 L40 15 M24 39 L32 13 M28 43 L46 22" strokeWidth="1.8" />
      <path d="M32 13 Q40 11 40 15 Q46 17 46 22" fill="var(--paper)" />
      <circle cx="24" cy="44" r="6" fill="var(--red)" stroke="none" />
    </g>
  ),
  mountain: (
    <>
      <path d="M2 54 L24 20 L36 36 L44 26 L62 54 Z" fill="var(--line)" stroke="none" />
      <path d="M2 54 L24 20 L42 54 Z" fill="var(--blue)" stroke="none" />
      <path className="trail" pathLength={1} d="M14 54 Q24 46 18 40 T24 22" stroke="var(--red)" strokeWidth="2" strokeDasharray="0.06 0.04" />
      <g className="flag">
        <path d="M24 21 V8" />
        <path d="M24 8 L34 11 L24 14 Z" fill="var(--red)" stroke="none" />
      </g>
    </>
  ),
  bike: (
    <>
      <g className="puff" fill="var(--line)" stroke="var(--soft)" strokeWidth="1.2">
        <circle cx="5" cy="40" r="2.5" /><circle cx="3" cy="34" r="2" />
      </g>
      <g className="bk">
        <g className="whl"><circle cx="15" cy="45" r="9" strokeWidth="3.2" /><circle cx="15" cy="45" r="2.2" fill="var(--ink)" /><path d="M15 38 V52 M8 45 H22" strokeWidth="1.2" /></g>
        <g className="whl"><circle cx="49" cy="45" r="9" strokeWidth="3.2" /><circle cx="49" cy="45" r="2.2" fill="var(--ink)" /><path d="M49 38 V52 M42 45 H56" strokeWidth="1.2" /></g>
        <path d="M8 40 H17 L24 43" stroke="var(--soft)" strokeWidth="2.6" />
        <rect x="24" y="36" width="12" height="10" rx="2" fill="var(--paper)" />
        <path d="M15 45 L26 36 M36 41 L49 45" strokeWidth="2.4" />
        <path d="M14 32 H27 L29 35 H15 Z" fill="var(--ink)" stroke="none" />
        <path d="M27 35 Q30 26 41 27 L44 33 Q36 37 29 35 Z" fill="var(--blue)" />
        <path d="M49 45 L43 25 M40 22 L44 24 L47 22" strokeWidth="2.4" />
        <circle cx="47.5" cy="30" r="2.6" fill="var(--red)" stroke="none" />
      </g>
    </>
  ),
}

type Props = { name: DoodleName; label: string; className?: string }

/** A doodle in a tile; click (or Enter/Space) plays its animation again from the start. */
export default function Doodle({ name, label, className = '' }: Props) {
  const btn = useRef<HTMLButtonElement>(null)
  const timer = useRef(0)
  const play = () => {
    const b = btn.current
    if (!b) return
    b.classList.remove('play')
    void b.offsetWidth // restart the CSS animations
    b.classList.add('play')
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => b.classList.remove('play'), 2200)
  }
  return (
    <button ref={btn} type="button" className={`doodle d-${name} ${className}`.trim()} onClick={play}
      aria-label={`${label}: play animation`} title="Click me">
      <svg viewBox="0 0 64 64" aria-hidden="true">{art[name]}</svg>
    </button>
  )
}
