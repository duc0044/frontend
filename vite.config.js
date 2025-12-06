import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ['fe.devbmt.online', '.trycloudflare.com', "frontend-production-8824.up.railway.app"],
  }
})
