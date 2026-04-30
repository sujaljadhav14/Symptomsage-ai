import { Router } from 'express';
import { handleSendReport } from '../controllers/reportController.js';
import { reportRateLimiter } from '../middlewares/rateLimiter.js';

const router = Router();

router.post('/send-report', reportRateLimiter, handleSendReport);

export default router;
