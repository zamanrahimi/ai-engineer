import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages serves 404.html for any path it does not have a file for.
 * Shipping a copy of index.html as 404.html means /home (and any other path)
 * loads the app instead of GitHub's not-found page.
 */
function pagesFallback(): Plugin {
  return {
    name: 'pages-fallback',
    apply: 'build',
    closeBundle() {
      const index = resolve(__dirname, 'dist/index.html')
      if (existsSync(index)) copyFileSync(index, resolve(__dirname, 'dist/404.html'))
    },
  }
}

// User site: https://zamanrahimi.github.io/
export default defineConfig({
  base: '/',
  plugins: [react(), pagesFallback()],
  server: {
    fs: { allow: ['..'] },
  },
})
