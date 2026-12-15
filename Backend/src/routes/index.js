import express, { Router } from 'express'
import { notFoundHandler } from '../middleware/notFound.middleware.js'
import healthRoutes from './health.routes.js'
import accountRoutes from './admin/account.routes.js'
import authRoutes from './admin/auth.routes.js'
import collectionRoutes from './admin/collection.routes.js'
import dashboardRoutes from './admin/dashboard.routes.js'
import distributorRoutes from './admin/distributor.routes.js'
import operationsRoutes from './admin/operations.routes.js'
import publicRoutes from './admin/public.routes.js'
import inquiryRoutes from './website/inquiry.routes.js'
import siteRoutes from './website/site.routes.js'

const websiteMiddleware = [
  express.json({ limit: '64kb' }),
  express.urlencoded({ extended: true, limit: '64kb' }),
]
const router = Router()

router.use(healthRoutes)
router.use('/inquiries', ...websiteMiddleware, inquiryRoutes, notFoundHandler)
router.use('/site', ...websiteMiddleware, siteRoutes, notFoundHandler)

export const adminRoutes = Router()

adminRoutes.use(healthRoutes)
adminRoutes.use('/public', publicRoutes)
adminRoutes.use(authRoutes)
adminRoutes.use(accountRoutes)
adminRoutes.use('/dashboard', dashboardRoutes)
adminRoutes.use('/super-distributors', distributorRoutes)
adminRoutes.use(operationsRoutes)
adminRoutes.use('/collections', collectionRoutes)

export default router
