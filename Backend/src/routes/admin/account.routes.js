import { Router } from 'express'
import {
  deleteStaffAction,
  getLoginHistoryAction,
  getPasswordAction,
  getProfileAction,
  heartbeatLoginHistoryAction,
  listActivityAction,
  listStaffAction,
  postPasswordAction,
  saveStaffAction,
  updateProfileAction,
} from '../../controllers/admin/account.controller.js'
import { requireAuth, requireDb, verifyCsrf } from '../../middleware/auth.middleware.js'

const router = Router()
const protect = [requireDb, requireAuth, verifyCsrf]

router.get('/profile', ...protect, getProfileAction)
router.post('/profile', ...protect, updateProfileAction)
router.patch('/profile', ...protect, updateProfileAction)

router.get('/password', ...protect, getPasswordAction)
router.post('/password', ...protect, postPasswordAction)

router.get('/login-history', ...protect, getLoginHistoryAction)
router.post('/login-history', ...protect, heartbeatLoginHistoryAction)

router.get('/staff', ...protect, listStaffAction)
router.post('/staff', ...protect, saveStaffAction)
router.put('/staff/:id', ...protect, saveStaffAction)
router.patch('/staff/:id', ...protect, saveStaffAction)
router.delete('/staff', ...protect, deleteStaffAction)
router.delete('/staff/:id', ...protect, deleteStaffAction)

router.get('/users', ...protect, listStaffAction)
router.post('/users', ...protect, saveStaffAction)
router.put('/users/:id', ...protect, saveStaffAction)
router.patch('/users/:id', ...protect, saveStaffAction)
router.delete('/users', ...protect, deleteStaffAction)
router.delete('/users/:id', ...protect, deleteStaffAction)

router.get('/activity', ...protect, listActivityAction)

export default router
