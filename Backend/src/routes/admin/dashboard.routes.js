import { Router } from 'express'
import {
  getDashboardAction,
  postSearchTotalsAction,
  postTrafficAction,
} from '../../controllers/admin/dashboard.controller.js'
import { requireAuth, requireDb, verifyCsrf } from '../../middleware/auth.middleware.js'

const router = Router()
const protect = [requireDb, requireAuth, verifyCsrf]

router.get('/', ...protect, getDashboardAction)
router.post('/traffic', ...protect, postTrafficAction)
router.post('/search', ...protect, postSearchTotalsAction)

export default router
