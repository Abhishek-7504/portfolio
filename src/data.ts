import type { DoodleName } from './components/Doodle'

// All site content lives here. Edit this file to update the portfolio; components only render it.

export const profile = {
  name: 'Abhishek G A',
  role: 'Full-stack engineer · Bangalore',
  summary:
    'I build the parts of a product that have to be right: backends that stay correct under concurrent edits, secure document processing, and LLM pipelines. Right now that means a multi-tenant eSignature and contract-lifecycle SaaS at Skypoint Cloud.',
  email: 'abhi752004@gmail.com',
  github: 'https://github.com/abhishek-7504/',
  linkedin: 'https://www.linkedin.com/in/abhishek-g-a-441436255/',
  resume: 'resume.pdf',
  source: 'https://github.com/Abhishek-7504/portfolio',
}

export type Figure = { prefix?: string; value: number; decimals: number; suffix?: string; label: string }
export const figures: Figure[] = [
  { prefix: '20→', value: 2000, decimals: 0, label: 'file limit for bulk contract import after I rebuilt it' },
  { value: 99.4, decimals: 1, suffix: '%', label: 'of a 700+ file production batch imported or de-duplicated, in about 20 min' },
  { value: 98.4, decimals: 1, suffix: '%', label: 'OCR success across 1,000+ scanned pages, about 3.6 s per document' },
  { value: 11.8, decimals: 1, suffix: 's', label: 'embedding cold start removed by moving to a regional AI endpoint' },
]

export type WorkItem = { title: string; body: string; tag?: string }
export type Role = { title: string; dates: string; items: WorkItem[] }

export const company = {
  name: 'Skypoint Cloud',
  meta: 'Mar 2026 – present · Multi-tenant eSignature & contract-lifecycle SaaS · React, Node.js, PostgreSQL, GCP',
}

export const roles: Role[] = [
  {
    title: 'Software Development Engineer 1',
    dates: 'Sep 2026 – present',
    items: [
      { title: 'Customer-facing product demos', body: 'Presented live demos to customers across e-signature workflows, contract redlining and bulk import. Answered technical questions live and took the feedback back to the roadmap.' },
      { title: 'Keyless AI platform migration', body: 'Moved every Gemini call across all server modules to keyless Vertex AI auth, and removed 11.8 s embedding cold starts by switching to a regional endpoint.', tag: 'Gemini · Vertex AI · GCP' },
      { title: 'Race-safe concurrent editing', body: 'Row locks plus a version token checked inside the UPDATE itself. A stale second tab now gets a 409 conflict instead of silently overwriting someone’s edit or creating a duplicate version.', tag: 'PostgreSQL · concurrency' },
      { title: 'Streaming large exports', body: 'Streamed multi-hundred-MB signed-document ZIP exports instead of buffering them in memory, and fixed a timeout middleware bug that left long downloads hanging. Exports that used to fail now finish.', tag: 'Node.js streams · Express' },
      { title: 'Witness & in-person signing', body: 'Built end to end: data model, API, signing UI, audit trail and sealed PDF. A senior-living customer needed witness signing.', tag: 'Full stack · eSignature' },
    ],
  },
  {
    title: 'Software Development Intern',
    dates: 'Mar 2026 – Sep 2026',
    items: [
      { title: 'Bulk contract import, rebuilt', body: 'Moved import onto a durable PostgreSQL ledger with atomic status updates and raised the limit from 20 to 2,000 files. A 700+ file production batch finished in about 20 min, with 99.4% imported or de-duplicated.', tag: 'PostgreSQL · BullMQ · hashing' },
      { title: 'Word redlining engine', body: 'A .docx parser hardened against XXE and zip bombs. It extracts tracked edits and reapplies accepted ones with formatting intact. It runs for production customers, and several customers asked for it in sales demos.', tag: 'Document security · OOXML' },
      { title: 'Brute-force-proof signing forms', body: 'Moved password checks for public signing forms server-side, using signed, password-bound cookies and a shared Redis rate limiter (5 tries per 15 min). The lockout holds across autoscaled instances.', tag: 'Security · Redis/Valkey' },
      { title: 'OCR for scanned contracts', body: 'Added Azure Document Intelligence OCR with full-text search and daily cost tracking. It has processed 1,000+ pages at 98.4% success, about 3.6 s per document.', tag: 'Azure Document Intelligence · search' },
    ],
  },
]

export type Category = 'ai' | 'web' | 'mobile' | 'data'
export const categories: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI & ML' },
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'data', label: 'Data' },
]

export type Project = {
  id: string
  title: string
  kind: string
  body: string
  highlight?: string // phrase inside body to emphasise
  stack: string
  links: { label: string; url: string }[]
  tags: Category[]
  featured?: boolean
  logo: DoodleName
}

const gh = profile.github
export const projects: Project[] = [
  { id: 'smartmeet', logo: 'agents', featured: true, tags: ['ai', 'web'], title: 'SmartMeet AI', kind: 'IEEE project · team of 3 · Apr – Sep 2025',
    body: 'A multi-agent LLM pipeline (LLaMA 3 via Ollama, run locally) that turns Google Meet transcripts into summaries, action items for each participant, and follow-up emails, served through a REST API. Includes a Chrome extension that captures live captions with MutationObserver.',
    stack: 'Python · LLaMA 3 · Ollama · REST · Chrome extension',
    links: [{ label: 'Team repo', url: 'https://github.com/kiranraj077/SmartMeet/' }, { label: 'Agent pipeline', url: gh + 'ai-agent' }] },
  { id: 'address', logo: 'house-tag', tags: ['ai'], title: 'Property address classifier', kind: 'NLP · DistilBERT',
    body: 'Sorts noisy raw property-address text into five classes (flat, house or plot, land parcel, commercial unit, other). The fine-tuned DistilBERT model reached 93% validation accuracy.',
    highlight: '93% validation accuracy', stack: 'Python · Transformers · DistilBERT', links: [{ label: 'Code', url: gh + 'House-Classification' }] },
  { id: 'workout', logo: 'dumbbell', tags: ['web'], title: 'Personal workout tracker', kind: 'Web app · live',
    body: 'A responsive React app with a 30-day push/pull/legs planner, saved progress and weights, and workouts that unlock as you go.',
    stack: 'React · JavaScript · CSS', links: [{ label: 'Live site', url: 'https://consistency-builder.netlify.app/' }, { label: 'Code', url: gh + 'Personal-Workout-Tracker' }] },
  { id: 'pdf', logo: 'pdf', tags: ['ai'], title: 'PDF summariser', kind: 'NLP · abstractive summaries',
    body: 'Pulls text from any PDF page by page, splits it into chunks the model can take, and writes an abstractive summary with DistilBART.',
    stack: 'Python · PyPDF2 · Hugging Face', links: [{ label: 'Code', url: gh + 'PDF-Summariser' }] },
  { id: 'stt', logo: 'mic', tags: ['mobile', 'ai'], title: 'Speech-to-text for Android', kind: 'Mobile · offline speech recognition',
    body: 'An Android app that transcribes WAV audio on the device using Vosk models, with no cloud call.',
    stack: 'Java · Android · Vosk', links: [{ label: 'Code', url: gh + 'Speech-to-text-app' }] },
  { id: 'ipl', logo: 'batsman', tags: ['data'], title: 'IPL batting intent analysis', kind: 'Data analysis',
    body: 'Uses IPL 2025 ball-by-ball data to split innings into phases, then compares strike rate, boundary and dot-ball percentages, and scoring by over.',
    stack: 'Python · pandas · Jupyter', links: [{ label: 'Code', url: gh + 'IPL-batter-analysis' }] },
  { id: 'heart', logo: 'heart', tags: ['ai', 'data'], title: 'Heart disease risk', kind: 'ML · classification',
    body: 'An end-to-end workflow on the UCI dataset: preprocessing, comparing several models with grid search, then evaluating with ROC-AUC and F1.',
    stack: 'Python · scikit-learn', links: [{ label: 'Code', url: gh + 'Heart-Disease-Classification' }] },
  { id: 'segments', logo: 'clusters', tags: ['ai', 'data'], title: 'Customer segmentation', kind: 'ML · clustering',
    body: 'Groups mall customers with K-Means on income and spending score, so campaigns can be aimed at each segment.',
    stack: 'Python · scikit-learn', links: [{ label: 'Code', url: gh + 'Customer-Segmentation' }] },
  { id: 'house', logo: 'house-price', tags: ['ai', 'data'], title: 'House price prediction', kind: 'ML · regression',
    body: 'Predicts house prices from rooms, age, median income and location with XGBoost.',
    stack: 'Python · XGBoost', links: [{ label: 'Code', url: gh + 'House-Price-Prediction' }] },
]

export const education = {
  school: 'Nitte Meenakshi Institute of Technology',
  degree: 'B.Tech, Information Science and Engineering · CGPA 7.48',
  where: 'Bangalore · 2022 – 2026',
}

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills', hideOnPhone: true },
  { id: 'hobbies', label: 'Hobbies', hideOnPhone: true },
  { id: 'contact', label: 'Contact' },
]

export const hobbies: { name: string; line: string; doodle: DoodleName }[] = [
  { name: 'Fitness & gym', line: 'In the gym', doodle: 'kettlebell' },
  { name: 'Coding puzzles', line: 'DSA practice on LeetCode', doodle: 'code' },
  { name: 'Football', line: 'On the pitch', doodle: 'football' },
  { name: 'Badminton', line: 'On the court', doodle: 'shuttle' },
  { name: 'Trekking', line: 'On the trail', doodle: 'mountain' },
  { name: 'Bike rides', line: 'On the road', doodle: 'bike' },
]
