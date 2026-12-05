import express from 'express';
import * as controllers from '../controllers/auth.controller.js';
import secureRoute from '../middlewares/secureRoute.js';

const router = express.Router();
// auth routes
router.post('/register', controllers.register);
router.post('/login', controllers.login);
router.get('/get_me', secureRoute, controllers.getMe);
router.all('/logout', secureRoute, controllers.logout);

// otp routes
router.post('/otp_verify', controllers.otp);

// new refresh token route
router.get('/new_token', secureRoute, controllers.newToken);

export default router;
