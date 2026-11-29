import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativa: o site roda em matheuszinhoo.github.io/portfolio-matheus/
export default defineConfig({
  plugins: [react()],
  base: './',
})
