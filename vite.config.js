import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas: el sitio funciona igual en GitHub Pages
  // (usuario.github.io/repo/), Vercel, Netlify o un dominio propio.
  base: './',
})
