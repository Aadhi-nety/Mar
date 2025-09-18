import express from 'express';
import {
  getTours,
  getTour,
  createTour,
  updateTour,
  deleteTour
} from '../controllers/tourController';
import { authenticateToken } from '../middleware/auth';

// DEBUG: Check which functions are imported
console.log('=== DEBUG: Imported functions ===');
console.log('getTours:', typeof getTours, getTours);
console.log('getTour:', typeof getTour, getTour);
console.log('createTour:', typeof createTour, createTour);
console.log('updateTour:', typeof updateTour, updateTour);
console.log('deleteTour:', typeof deleteTour, deleteTour);
console.log('=================================');

const router = express.Router();

router.get('/', authenticateToken, getTours);
router.get('/:id', getTour);
router.post('/', authenticateToken, createTour);
router.put('/:id', authenticateToken, updateTour);
router.delete('/:id', authenticateToken, deleteTour);

export default router;