import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En producción se publica en GitHub Pages bajo /hoteles-Jorge/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/hoteles-Jorge/' : '/',
}))
