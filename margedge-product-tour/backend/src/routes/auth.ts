import express from 'express';
import { body, validationResult } from 'express-validator';
import { register, login } from '../controllers/authController';

const router = express.Router();

router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').notEmpty().trim()
], register);

router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').exists()
], login); // Fixed: Changed 'logi' to 'login'

export default router;