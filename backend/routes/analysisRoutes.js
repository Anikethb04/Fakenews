import express from 'express';
import {
  analyzeArticle,
  getHistory,
  deleteAnalysis,
} from '../controllers/analysisController.js';
import { auth } from '../middleware/auth.js';
import {
  validateAnalysis,
  handleValidationErrors,
} from '../middleware/validation.js';

const router = express.Router();

// All routes require authentication
router.use(auth);

router.post(
  '/analyze',
  validateAnalysis,
  handleValidationErrors,
  analyzeArticle
);
router.get('/history', getHistory);
router.delete('/history/:id', deleteAnalysis);

export default router;
