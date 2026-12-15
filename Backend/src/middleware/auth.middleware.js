import { isDbConnected } from '../config/db.js'
import { env } from '../config/env.js'
import { Session } from '../models/admin/Session.model.js'
import { User } from '../models/admin/User.model.js'
import { ApiError } from '../utils/ApiError.js'
import { randomToken, safeEqual } from '../utils/crypto.js'
import { ensureMemoryDefaultAdmin, memoryStore } from '../utils/memoryStore.js'

export function sanitizeUser(user) {
  if (!user) return null
  const profile = user.profile || {}
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    state: user.state,
    shop: profile.shop || '',
    mobile: profile.mobile || '',
    address: profile.address || '',
  }
}

export function cookieOptions(maxAgeMs = env.sessionTtlMs) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    path: '/',
    maxAge: maxAgeMs,
  }
}

export async function attachSession(req, res, next) {
  try {
    const rawToken = req.cookies?.[env.sessionCookie]
    if (rawToken) {
      if (isDbConnected()) {
        const session = await Session.findOne({
          token: rawToken,
          expiresAt: { $gt: new Date() },
        })
        if (session) {
          const user = await User.findOne({ _id: session.userId, state: 'active' })
          if (user) {
            req.session = session
            req.user = user
            req.csrfToken = session.csrf
            return next()
          }
        }
      } else if (env.nodeEnv !== 'production') {
        await ensureMemoryDefaultAdmin()
        const now = Date.now()
        const session = memoryStore.sessions.find(
          (item) => item.token === rawToken && new Date(item.expiresAt).getTime() > now,
        )
        if (session) {
          const user = memoryStore.users.find(
            (item) => String(item._id) === String(session.userId) && item.state === 'active',
          )
          if (user) {
            req.session = session
            req.user = user
            req.csrfToken = session.csrf
            return next()
          }
        }
      }
    }

    let csrf = req.cookies?.[env.csrfCookie]
    if (!csrf) {
      csrf = randomToken(24)
      res.cookie(env.csrfCookie, csrf, cookieOptions())
    }
    req.session = null
    req.user = null
    req.csrfToken = csrf
    return next()
  } catch (err) {
    return next(err)
  }
}

export function requireAuth(req, _res, next) {
  if (!req.user || !req.session) {
    return next(new ApiError(401, 'Please sign in to continue.'))
  }
  return next()
}

export function verifyCsrf(req, _res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next()
  const headerToken = String(req.headers['x-csrf-token'] || '')
  const expectedToken = req.session?.csrf || req.cookies?.[env.csrfCookie] || ''
  if (!headerToken || !expectedToken || !safeEqual(headerToken, expectedToken)) {
    return next(new ApiError(403, 'Invalid or missing CSRF token. Refresh and try again.'))
  }
  return next()
}

export function requireDb(_req, _res, next) {
  if (!isDbConnected() && env.nodeEnv === 'production') {
    return next(new ApiError(503, 'MongoDB is not connected. Configure MONGODB_URI and start MongoDB.'))
  }
  return next()
}
