import { Router } from 'express'
import {
  deleteCollectionAction,
  getCollectionAction,
  postCollectionAction,
} from '../../controllers/admin/collection.controller.js'
import { requireAuth, requireDb, verifyCsrf } from '../../middleware/auth.middleware.js'

const router = Router()
const protect = [requireDb, requireAuth, verifyCsrf]

router.get('/:collection', ...protect, getCollectionAction)
router.post('/:collection', ...protect, postCollectionAction)
router.post('/:collection/:id', ...protect, postCollectionAction)
router.put('/:collection/:id', ...protect, postCollectionAction)
router.patch('/:collection/:id', ...protect, postCollectionAction)
router.delete('/:collection', ...protect, deleteCollectionAction)
router.delete('/:collection/:id', ...protect, deleteCollectionAction)

export default router
