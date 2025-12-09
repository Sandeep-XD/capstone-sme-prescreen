import { Router } from 'express';
import { loginController, logoutController, refreshController, registerController } from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { loginValidator, registerValidator } from '../utils/validators.js';

const router = Router();

router.post('/register', registerValidator, registerController);
router.post('/login', loginValidator, loginController);
router.post('/refresh', refreshController);
router.post('/logout', authMiddleware, logoutController);

export default router;

