import type { CSSProperties } from 'react'

// The hero picture: a contract page whose redlines strike through, signatures draw and seal stamps down.
// All motion is CSS (styles.css, "html.js .sheet ..."); pathLength="1" lets every stroke animate with dasharray 1.

const i = (n: number) => ({ '--i': n }) as CSSProperties

const callouts = [
  { d: 'M384 209 C 420 160, 470 150, 500 150', x: 504, y: 146, anchor: 'start', lines: ['Tracked edits', 'read from .docx'] },
  { d: 'M200 418 C 150 418, 120 400, 100 400', x: 96, y: 392, anchor: 'end', lines: ['Signer +', 'witness'] },
  { d: 'M472 352 C 488 352, 496 336, 500 330', x: 504, y: 314, anchor: 'start', lines: ['Sealed PDF,', 'audit trail'] },
  { d: 'M170 470 C 130 470, 110 480, 100 490', x: 96, y: 488, anchor: 'end', lines: ['OCR for', 'scanned pages'] },
  { d: 'M200 160 C 150 160, 120 170, 100 175', x: 96, y: 170, anchor: 'end', lines: ['Version-safe', 'edits'] },
] as const

export default function ContractSheet() {
  return (
    <svg className="sheet" viewBox="-30 30 680 500" role="img" aria-labelledby="artT">
      <title id="artT">A contract page with tracked edits in red, a blue signature and a sealed stamp</title>
      <defs>
        <linearGradient id="seal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--red)' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, var(--red) 70%, #000)' }} />
        </linearGradient>
      </defs>

      {/* back page + shadow + page */}
      <rect x="196" y="52" width="300" height="410" rx="6" transform="rotate(5 346 257)" fill="var(--line)" opacity=".6" />
      <rect x="170" y="70" width="300" height="410" rx="6" fill="#000" opacity=".08" transform="translate(10 12)" />
      <rect className="pg" x="170" y="70" width="300" height="410" rx="6" strokeWidth="1.5" />

      {/* heading */}
      <rect className="ink" x="200" y="100" width="150" height="12" rx="2" />
      <rect className="ln" x="200" y="122" width="96" height="7" rx="2" />

      <g className="ln">
        <rect x="200" y="152" width="240" height="6" rx="2" />
        <rect x="200" y="168" width="226" height="6" rx="2" />
        <rect x="200" y="184" width="236" height="6" rx="2" />
      </g>

      {/* redline 1: deleted (struck) then inserted (underlined) */}
      <rect x="200" y="206" width="180" height="6" rx="2" fill="var(--red)" opacity=".35" />
      <line className="st" pathLength={1} x1="196" y1="209" x2="384" y2="209" stroke="var(--red)" strokeWidth="2" />
      <rect className="ins" x="200" y="222" width="150" height="6" rx="2" fill="var(--red)" />
      <line className="ins" x1="200" y1="233" x2="350" y2="233" stroke="var(--red)" strokeWidth="1.5" />
      <path className="bar" d="M444 200 v40" stroke="var(--red)" strokeWidth="3" />

      <g className="ln">
        <rect x="200" y="250" width="232" height="6" rx="2" />
        <rect x="200" y="266" width="210" height="6" rx="2" />
      </g>

      {/* redline 2 */}
      <rect x="200" y="282" width="120" height="6" rx="2" fill="var(--red)" opacity=".35" />
      <line className="st s2" pathLength={1} x1="196" y1="285" x2="324" y2="285" stroke="var(--red)" strokeWidth="2" />
      <rect className="ins s2" x="330" y="282" width="80" height="6" rx="2" fill="var(--red)" />

      <g className="ln">
        <rect x="200" y="298" width="238" height="6" rx="2" />
        <rect x="200" y="314" width="160" height="6" rx="2" />
      </g>

      {/* signer */}
      <line x1="200" y1="420" x2="330" y2="420" stroke="var(--soft)" strokeWidth="1" />
      <path className="sig" pathLength={1} fill="none" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        d="M206 410 c10 -30 22 -34 20 -8 c-2 18 -8 20 -4 4 c6 -22 18 -26 22 -6 c3 14 8 12 14 -2 c5 -12 10 -10 12 2 c2 10 8 8 16 -4 c6 -8 14 -10 26 -6" />
      <rect className="ln" x="200" y="430" width="70" height="6" rx="2" />

      {/* witness */}
      <line x1="350" y1="420" x2="440" y2="420" stroke="var(--soft)" strokeWidth="1" />
      <path className="sig s2" pathLength={1} fill="none" stroke="var(--blue)" strokeWidth="2.5" strokeLinecap="round"
        d="M356 412 c8 -16 16 -18 18 -6 c2 10 10 8 16 -2 c4 -6 10 -6 14 0" />
      <rect className="ln" x="350" y="430" width="52" height="6" rx="2" />

      {/* seal */}
      <g transform="translate(428 352)">
        <g className="seal">
          <circle r="44" fill="#000" opacity=".1" transform="translate(4 5)" />
          <circle r="44" fill="url(#seal)" />
          <circle r="36" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 3" opacity=".8" />
          <path d="M-14 0 l9 10 l19 -22" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* scan corners (OCR) */}
      <path d="M170 455 v25 h25" fill="none" stroke="var(--blue)" strokeWidth="3" />
      <path d="M470 95 v-25 h-25" fill="none" stroke="var(--blue)" strokeWidth="3" />

      <g className="callouts">
        {callouts.map((c, n) => (
          <g key={c.lines[0]}>
            <path className="lead" pathLength={1} d={c.d} style={i(n)} />
            {c.lines.map((t, k) => (
              <text key={t} className="call" x={c.x} y={c.y + k * 19} textAnchor={c.anchor} style={i(n)}>{t}</text>
            ))}
          </g>
        ))}
      </g>
    </svg>
  )
}
