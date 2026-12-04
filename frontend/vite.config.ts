import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// User site: https://zamanrahimi.github.io/
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    fs: { allow: ['..'] },
  },
})
