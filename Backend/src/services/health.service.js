import { getDbStatus } from '../config/db.js'
import { getRedisStatus } from '../config/redis.js'

export function getHealthStatus() {
  return {
    ok: true,
    service: 'wlemil-backend',
    uptime: Math.floor(process.uptime()),
    database: getDbStatus(),
    redis: getRedisStatus(),
    timestamp: new Date().toISOString(),
  }
}
