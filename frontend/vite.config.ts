import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * The page components live in ../pages, outside this app folder, so node
 * cannot walk up to frontend/node_modules from them. Resolve their bare
 * imports as if they came from src, which keeps export maps working.
 */
function resolvePageImports(): Plugin {
  const standIn = resolve(__dirname, 'src/main.tsx')
  return {
    name: 'resolve-page-imports',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!importer || !/[\\/]pages[\\/]/.test(importer)) return null
      if (source.startsWith('.') || source.startsWith('/') || source.startsWith('\0')) return null
      return this.resolve(source, standIn, { skipSelf: true })
    },
  }
}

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
  plugins: [resolvePageImports(), react(), pagesFallback()],
  server: {
    fs: { allow: ['..'] },
  },
})
