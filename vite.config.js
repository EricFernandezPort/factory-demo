import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { healthPlugin } from './server/health.js'

// Dev server with hot module reloading: edit any file in src/ and the browser updates.
export default defineConfig({
  plugins: [react(), healthPlugin()],
  server: { port: 5173, open: false },
})
