import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'  // if using React
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',  // forward all /api requests to backend
    },
  },
})
