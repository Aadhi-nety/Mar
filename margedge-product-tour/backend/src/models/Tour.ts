import express from 'express';
import {
  getTours,
  getTour,
  createTour,
  updateTour,
  deleteTour
} from '../controllers/tourController';
import { authenticateToken } from '../middleware/auth';

// DEBUG: Check middleware function
console.log('=== DEBUG: Middleware ===');
console.log('authenticateToken:', typeof authenticateToken, authenticateToken);
console.log('=========================');

const router = express.Router();

router.get('/', authenticateToken, getTours);
router.get('/:id', getTour);
router.post('/', authenticateToken, createTour);
router.put('/:id', authenticateToken, updateTour);
router.delete('/:id', authenticateToken, deleteTour);

export default router;