import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { BACKEND_URL } = loadEnv(mode, process.cwd(), 'BACKEND_')
  const proxy = {
    '/api': {
      target: BACKEND_URL || 'http://127.0.0.1:3333',
      changeOrigin: true,
      rewrite: path => path.slice(4)
    }
  }
  return {
    esbuild: { jsx: 'automatic' },
    server: { proxy },
    preview: { proxy }
  }
})
