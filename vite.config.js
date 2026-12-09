import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

const r = (f) => fileURLToPath(new URL(f, import.meta.url))

// base: './' — sayt istalgan papkada yoki domenda ishlashi uchun
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // ikki sahifa: sayt (index.html) va admin panel (admin.html)
  build: {
    rollupOptions: {
      input: { main: r('./index.html'), admin: r('./admin.html') },
    },
  },
})
