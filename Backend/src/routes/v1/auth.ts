// Node modules
import express from 'express';

// Controllers
import register from '@/controllers/v1/auth/register';

// Middlewares

// Models

const router = express.Router();

router.post('/register', register);

export default router;
