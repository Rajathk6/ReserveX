import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { RefreshTokenRotationController } from '../controllers/refreshToken.controller.js';
import { authenticationHandler, authorizationHandler } from '../../../middleware/AuthHandler.js';
import { validationHandler } from '../../../middleware/ValidationHandler.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';
import { UserRole } from '@prisma/client';
import { rateLimiter } from '../../../middleware/RateLimiter.js';

const authRouter = Router();
const authController = new AuthController();
const refreshTokenRotationController = new RefreshTokenRotationController();

authRouter.post(
  '/register',
  rateLimiter({ limit: 3, windowSec: 60 }),
  validationHandler(registerSchema, 'body'),
  authController.register.bind(authController),
);

authRouter.post(
  '/login',
  rateLimiter({ limit: 5, windowSec: 60 }),
  validationHandler(loginSchema, 'body'),
  authController.login.bind(authController),
);

authRouter.post(
  '/refresh',
  rateLimiter({ limit: 10, windowSec: 60 }),
  refreshTokenRotationController.refresh.bind(refreshTokenRotationController),
);

authRouter.post('/logout', authController.logout.bind(authController));

authRouter.get('/profile', authenticationHandler, authController.profile.bind(authController));

authRouter.get(
  '/admin',
  authenticationHandler,
  authorizationHandler(UserRole.ADMIN),
  authController.admin.bind(authController),
);

export default authRouter;
