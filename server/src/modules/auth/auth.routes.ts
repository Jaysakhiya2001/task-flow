import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { validate } from '../../middleware/validate.middleware.js';
import { signupSchema, loginSchema } from './auth.schema.js';
import { authGuard } from '../../middleware/auth.middleware.js';

const router = Router();

router.post('/signup', validate(signupSchema), AuthController.signup);
router.post('/login', validate(loginSchema), AuthController.login);
router.post('/logout', authGuard, AuthController.logout);
router.get('/me', authGuard, AuthController.getMe);

export default router;
