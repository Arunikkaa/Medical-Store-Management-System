// backend/routes/userRoutes.js
import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { updateUserDetails } from '../controllers/userController.js';

const router = express.Router();

// Route to update user details. This should be a protected route.
router.put('/details', authMiddleware, updateUserDetails);

export default router;