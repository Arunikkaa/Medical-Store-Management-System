import express from 'express';
import { getProductsByCategory } from '../controllers/productController.js';

const router = express.Router();

// API: /api/products/category/:category
router.get('/category/:category', getProductsByCategory);

export default router;
