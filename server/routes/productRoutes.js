// import express from 'express';
// import { getProductsByCategory } from '../controllers/productController.js';

// const router = express.Router();

// // API: /api/products/category/:category
// router.get('/category/:category', getProductsByCategory);

// export default router;


// productRoutes.js
import express from 'express';
import { getProductsByCategory, searchProducts } from '../controllers/productController.js';

const router = express.Router();

// API: /api/products/category/:category
router.get('/category/:category', getProductsByCategory);

// New API: /api/products/search?q=...
router.get('/search', searchProducts);

export default router;