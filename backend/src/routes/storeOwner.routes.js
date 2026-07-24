import { Router } from 'express';
import { dashboard, listRatings } from '../controllers/storeOwner.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';

const router = Router();

router.use(authenticateToken, authorizeRoles('STORE_OWNER'));
router.get('/dashboard', dashboard);
router.get('/ratings', listRatings);

export default router;
