import express from 'express';
import {
  enrollCourse,
  getUserEnrollments,
  updateEnrollmentProgress,
} from '../controllers/enrollment.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', protect, enrollCourse);
router.get('/me', protect, getUserEnrollments);
router.put('/:id/progress', protect, updateEnrollmentProgress);

export default router;
