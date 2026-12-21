
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/sweety-blood-glucose-tracker/',
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
