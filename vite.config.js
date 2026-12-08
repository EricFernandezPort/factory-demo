import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server with hot module reloading: edit any file in src/ and the browser updates.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: false },
})
