import { getHealthStatus } from '../services/health.service.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const healthCheck = asyncHandler(async (_req, res) => {
  res.status(200).json(getHealthStatus())
})
