// Node Modules
import { Router } from 'express';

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

export default router;
