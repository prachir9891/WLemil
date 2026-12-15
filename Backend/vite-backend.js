import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createConnection } from 'node:net'
import { setTimeout } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

const backendDir = fileURLToPath(new URL('./', import.meta.url))
const backendEntry = fileURLToPath(new URL('./server.js', import.meta.url))
const hostname = '127.0.0.1'

let settings = {}
try {
  settings = dotenv.parse(readFileSync(new URL('./.env', import.meta.url)))
} catch (err) {
  if (err.code !== 'ENOENT') throw err
}

const port = Number(process.env.BACKEND_PORT || settings.BACKEND_PORT || settings.PORT || 3019)
const target = `http://${hostname}:${port}`

export const backendProxy = {
  '/api': { target, changeOrigin: true },
  '/uploads': { target, changeOrigin: true },
}

function isBackendPortOpen() {
  return new Promise((resolve) => {
    const socket = createConnection({ host: hostname, port })
    socket.once('connect', () => {
      socket.destroy()
      resolve(true)
    })
    socket.once('error', () => resolve(false))
  })
}

async function waitForBackend(logger) {
  const deadline = Date.now() + 10_000
  while (Date.now() < deadline) {
    try {
      const response = await fetch(target + '/api/health', { signal: AbortSignal.timeout(500) })
      const health = await response.json()
      if (response.ok) {
        if (health.service !== 'wlemil-backend') {
          logger.error(`[Backend] A different service is using port ${port}. Set BACKEND_PORT in Backend/.env.`)
        }
        return
      }
    } catch {
      // The backend may still be starting.
    }
    await setTimeout(150)
  }
  logger.warn(`[Backend] The API at ${target} is still unavailable.`)
}

export function autoStartBackend() {
  return {
    name: 'auto-start-shared-backend',
    async configureServer(server) {
      if (await isBackendPortOpen()) {
        await waitForBackend(server.config.logger)
        return
      }

      const child = spawn(process.execPath, [backendEntry], {
        cwd: backendDir,
        env: { ...process.env, BACKEND_PORT: String(port) },
        stdio: 'inherit',
      })
      const stop = () => {
        if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM')
      }
      // Vite closes and replaces its HTTP server on config reload within the same process.
      process.once('exit', stop)
      child.once('exit', () => process.off('exit', stop))
      child.once('error', (err) => {
        process.off('exit', stop)
        server.config.logger.error(`[Backend] Could not start: ${err.message}`)
      })
      child.unref()

      await waitForBackend(server.config.logger)
    },
  }
}
