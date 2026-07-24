import { Router } from 'express';
import { listStores } from '../controllers/store.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';

const router = Router();

router.use(authenticateToken, authorizeRoles('USER'));
router.get('/', listStores);

export default router;
