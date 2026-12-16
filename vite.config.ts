import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative asset paths: the same build works at a domain root (Vercel) and under a sub-path (Claude artifact).
  base: './',
  plugins: [react()],
})
