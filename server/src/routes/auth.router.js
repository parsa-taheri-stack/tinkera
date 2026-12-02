import express from 'express';
import * as controllers from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', controllers.register);

export default router;
