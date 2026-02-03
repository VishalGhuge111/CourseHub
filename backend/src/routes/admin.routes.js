import express from 'express';
import { getAllUsers } from '../controllers/admin.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { requireAdmin } from '../middleware/role.middleware.js';

const router = express.Router();

router.get('/users', protect, requireAdmin, getAllUsers);

export default router;
