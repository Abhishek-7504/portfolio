import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { categories, projects, type Category, type Project } from '../data'
import Reveal from './Reveal'
import Doodle from './Doodle'

function Body({ p }: { p: Project }) {
  if (!p.highlight || !p.body.includes(p.highlight)) return <p>{p.body}</p>
  const [a, b] = p.body.split(p.highlight)
  return <p>{a}<em>{p.highlight}</em>{b}</p>
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const calm = useReducedMotion()
  const shown = projects.filter((p) => filter === 'all' || p.tags.includes(filter))

  return (
    <section className="band proj" id="projects">
      <div className="wrap">
        <Reveal as="h2">Projects</Reveal>
        <Reveal as="p" className="lede" delay={1}>
          What I build outside work, mostly AI and ML: multi-agent LLM pipelines, transformer classifiers, and some web and mobile apps.
        </Reveal>

        <Reveal className="filters" delay={2}>
          <div role="group" aria-label="Filter projects" style={{ display: 'contents' }}>
            {categories.map((c) => (
              <button key={c.key} id={`f-${c.key}`} type="button" aria-pressed={filter === c.key} onClick={() => setFilter(c.key)}>
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* layout + AnimatePresence: cards leaving fade out, the rest glide to their new grid spots */}
        <motion.div layout={!calm} className="grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, n) => (
              <motion.article
                key={p.id}
                layout={!calm}
                className={`card ${p.featured && filter === 'all' ? 'big' : ''}`}
                initial={calm ? false : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={calm ? undefined : { y: -6, transition: { type: 'spring', stiffness: 400, damping: 25 } }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                exit={calm ? undefined : { opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 260, damping: 28, delay: calm ? 0 : Math.min(n, 5) * 0.05 }}
              >
                <div className="phead">
                  <Doodle name={p.logo} label={p.title} className={p.featured && filter === 'all' ? 'big' : ''} />
                  <div>
                    <span className="kind">{p.kind}</span>
                    <h3>{p.title}</h3>
                  </div>
                </div>
                <Body p={p} />
                <span className="stack">{p.stack}</span>
                <div className="go">
                  {p.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener">{l.label} ↗</a>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
