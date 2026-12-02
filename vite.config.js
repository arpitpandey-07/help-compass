import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base works with HashRouter across localhost and any GitHub Pages repository path.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
