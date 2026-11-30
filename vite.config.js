/* eslint-env node */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sirve el sitio bajo /hoteles-Jorge/; Vercel (VERCEL=1) y el modo dev, en la raíz.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' && !process.env.VERCEL ? '/hoteles-Jorge/' : '/',
}))
