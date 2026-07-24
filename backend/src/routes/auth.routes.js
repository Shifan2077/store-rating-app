import { Router } from 'express';
import { changePassword, login, register } from '../controllers/auth.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.put('/change-password', authenticateToken, changePassword);

export default router;
