# Abhishek G A — portfolio

My personal site: work at Skypoint Cloud, personal projects, skills and contact.

**Live:** https://abhishekgrama.vercel.app

Built with **React 19, TypeScript and Vite**, plus [Motion](https://motion.dev) for the project-filter animations.

- Animated intro and hero (an SVG contract page whose redlines strike through, signatures draw and a seal stamps down)
- Scroll reveals, count-up figures, scroll progress and active-section nav
- Filterable project grid with layout animations
- Light / dark mode (Emerald & gold) with a circular reveal
- Custom cursor on mouse/trackpad; all motion respects `prefers-reduced-motion`

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Where things live

| Path | What |
|---|---|
| `src/data.ts` | All content: profile, figures, roles, projects, skills |
| `src/components/` | One component per section, plus Intro, Cursor, ModeToggle, Reveal |
| `src/hooks/motion.ts` | `useInView` and `useCountUp` |
| `src/styles.css` | Styles, colour tokens and animations |

Deployed on Vercel from `main` (Vite preset: build `npm run build`, output `dist`). Every push to `main` redeploys.
