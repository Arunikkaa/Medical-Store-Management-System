

 // routes/orderRoutes.js
import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createOrder, getOrders } from '../controllers/orderController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', createOrder);
router.get('/', getOrders);

// The `cancelOrder` route is intentionally removed as per your request.

export default router;