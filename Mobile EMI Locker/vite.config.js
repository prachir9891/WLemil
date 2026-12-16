import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig(async ({ command }) => {
  const base = '/admin/'
  const plugins = [react(), tailwind()]
  if (command === 'build') return { base, plugins }

  const backend = new URL('../Backend/vite-backend.js', import.meta.url)
  const { autoStartBackend, backendProxy } = await import(backend.href)

  return {
    base,
    plugins: [...plugins, autoStartBackend()],
    server: {
      host: true,
      port: Number(process.env.PORT || process.env.LOCAL_WEB_PORT || 5173),
      strictPort: false,
      proxy: backendProxy,
    },
    preview: {
      host: true,
      port: Number(process.env.PREVIEW_PORT || 4173),
      strictPort: false,
      proxy: backendProxy,
    },
  }
})
