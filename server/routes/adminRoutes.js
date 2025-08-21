



import express from 'express';
import { adminMiddleware } from '../middleware/adminMiddleware.js';
import { getStockDetails, updateProduct, deleteProduct, addProduct } from '../controllers/adminController.js';

const router = express.Router();

// Get all products with stock details
router.get('/stock-details', adminMiddleware, getStockDetails);

// --- ADDED ROUTE: To add a new product ---
router.post('/products', adminMiddleware, addProduct);

// Update a specific product (e.g., stock count)
router.put('/products/:id', adminMiddleware, updateProduct);

// Delete a product
router.delete('/products/:id', adminMiddleware, deleteProduct);

export default router;