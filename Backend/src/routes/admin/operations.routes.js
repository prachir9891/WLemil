import { Router } from 'express'
import {
  deleteEmailAction,
  deleteMediaAction,
  deleteSeoAction,
  getAlertsAction,
  getEmailAction,
  getMediaAction,
  getSeoAction,
  postAlertsAction,
  postEmailAction,
  postMediaAction,
  postSeoAction,
  updateEmailAction,
} from '../../controllers/admin/operations.controller.js'
import { requireAuth, requireDb, verifyCsrf } from '../../middleware/auth.middleware.js'

const router = Router()
const protect = [requireDb, requireAuth, verifyCsrf]

router.get('/media', ...protect, getMediaAction)
router.post('/media', ...protect, postMediaAction)
router.delete('/media', ...protect, deleteMediaAction)
router.delete('/media/:id', ...protect, deleteMediaAction)

router.get('/seo', ...protect, getSeoAction)
router.post('/seo', ...protect, postSeoAction)
router.delete('/seo', ...protect, deleteSeoAction)
router.post('/seo/:id', ...protect, postSeoAction)
router.put('/seo/:id', ...protect, postSeoAction)
router.patch('/seo/:id', ...protect, postSeoAction)

router.get('/email', ...protect, getEmailAction)
router.post('/email', ...protect, postEmailAction)
router.post('/email/:id', ...protect, postEmailAction)
router.put('/email', ...protect, updateEmailAction)
router.delete('/email', ...protect, deleteEmailAction)

router.get('/alerts', ...protect, getAlertsAction)
router.post('/alerts', ...protect, postAlertsAction)

export default router
