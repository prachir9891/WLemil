import { getDbStatus } from '../config/db.js'
import { env } from '../config/env.js'
import { getRedisStatus } from '../config/redis.js'

export function getHealthStatus() {
  const database = getDbStatus()
  return {
    ok: env.nodeEnv !== 'production' || database === 'connected',
    service: 'wlemil-backend',
    uptime: Math.floor(process.uptime()),
    database,
    redis: getRedisStatus(),
    timestamp: new Date().toISOString(),
  }
}
