import { profile } from '../data'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          Built with React, TypeScript and Vite ·{' '}
          <a href={profile.source} target="_blank" rel="noopener">Source on GitHub ↗</a>
        </span>
      </div>
    </footer>
  )
}
