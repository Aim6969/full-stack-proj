import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const api = (process.env.VITE_API_URL || env.VITE_API_URL || '').trim()
  if (command === 'build' && (process.env.RENDER === 'true' || process.env.RENDER === '1')) {
    if (!/^https:\/\/[^/]+\/?$/.test(api) || /localhost|127\.0\.0\.1/.test(api)) {
      throw new Error('Set VITE_API_URL to the HTTPS backend Web Service URL in Render Static Site > Environment, then redeploy.')
    }
  }
  return { plugins: [react()] }
})
