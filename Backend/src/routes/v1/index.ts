// Node Modules
import { Router } from 'express';

// Routes
import authRoutes from '@/routes/v1/auth';

const router = Router();

// Root Route
router.get('/', (req, res) => {
  res.status(200).json({
    message: 'App is live',
    status: 'ok',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);

export default router;
