import { Router } from 'express';
import { createRating, editRating } from '../controllers/rating.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';

const router = Router();

router.use(authenticateToken, authorizeRoles('USER'));
router.post('/', createRating);
router.put('/:storeId', editRating);

export default router;
