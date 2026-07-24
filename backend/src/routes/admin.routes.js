import { Router } from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';

const router = Router();

router.use(authenticateToken, authorizeRoles('ADMIN'));
router.get('/dashboard', adminController.dashboard);
router.post('/users', adminController.createUser);
router.get('/users', adminController.listUsers);
router.get('/users/:id', adminController.getUser);
router.post('/stores', adminController.createStore);
router.get('/stores', adminController.listStores);

export default router;
