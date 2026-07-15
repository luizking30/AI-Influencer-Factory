import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/characters': 'http://localhost:8000',
      '/chat': 'http://localhost:8000',
      '/assets': 'http://localhost:8000',
      '/generations': 'http://localhost:8000',
      '/health': 'http://localhost:8000',
    }
  }
})
