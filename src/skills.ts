// Skills, grouped, with a logo for each. Brand logos come from simple-icons (CC0, bundled — no remote images).
import {
  siClaude, siDocker, siDrizzle, siExpress, siGithubactions, siGooglecloud, siGooglegemini, siJavascript,
  siMeta, siMysql, siNodedotjs, siOpenjdk, siPython, siReact, siRedis, siTypescript, siVite, siVitest, siPostgresql,
} from 'simple-icons'

type Brand = { path: string; hex: string }
export type Glyph = 'api' | 'db' | 'prompt' | 'agents' | 'ocr' | 'vectors'
export type Skill = { name: string; note?: string; brand?: Brand; badge?: { text: string; hex: string }; glyph?: Glyph }
export type SkillGroup = { group: string; blurb: string; items: Skill[] }

export const skillGroups: SkillGroup[] = [
  { group: 'Languages', blurb: 'What I write every day', items: [
    { name: 'TypeScript', brand: siTypescript },
    { name: 'JavaScript', brand: siJavascript },
    { name: 'Python', brand: siPython },
    { name: 'Java', note: 'DSA', brand: siOpenjdk },
    { name: 'SQL', glyph: 'db' },
  ] },
  { group: 'Frontend', blurb: 'Interfaces people use', items: [
    { name: 'React 19', brand: siReact },
    { name: 'Vite', brand: siVite },
  ] },
  { group: 'Backend', blurb: 'APIs, workers and queues', items: [
    { name: 'Node.js', brand: siNodedotjs },
    { name: 'Express', brand: siExpress },
    { name: 'REST APIs', glyph: 'api' },
    { name: 'Drizzle ORM', brand: siDrizzle },
    { name: 'BullMQ', badge: { text: 'MQ', hex: 'E2453C' } },
  ] },
  { group: 'Databases', blurb: 'Where the data lives', items: [
    { name: 'PostgreSQL', brand: siPostgresql },
    { name: 'Redis / Valkey', brand: siRedis },
    { name: 'MySQL', brand: siMysql },
  ] },
  { group: 'Cloud & DevOps', blurb: 'Shipping and running it', items: [
    { name: 'Cloud Run', note: 'GCP', brand: siGooglecloud },
    { name: 'Vertex AI', note: 'GCP', brand: siGooglecloud },
    { name: 'Azure Document Intelligence', badge: { text: 'Az', hex: '0078D4' } },
    { name: 'Docker', brand: siDocker },
    { name: 'GitHub Actions', brand: siGithubactions },
    { name: 'Vitest', brand: siVitest },
  ] },
  { group: 'AI / ML', blurb: 'LLMs in production', items: [
    { name: 'Gemini', brand: siGooglegemini },
    { name: 'LLaMA', brand: siMeta },
    { name: 'Prompt engineering', glyph: 'prompt' },
    { name: 'Multi-agent pipelines', glyph: 'agents' },
    { name: 'OCR', glyph: 'ocr' },
    { name: 'Embeddings', glyph: 'vectors' },
    { name: 'Claude Code', brand: siClaude },
  ] },
]
