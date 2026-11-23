import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' — sayt istalgan papkada yoki domenda ishlashi uchun
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
