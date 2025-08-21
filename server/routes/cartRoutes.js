


// routes/cartRoutes.js
import express from 'express';
// Correct the import name from 'protect' to 'authMiddleware'
import { authMiddleware } from '../middleware/authMiddleware.js';

import {
    addToCart,
    getCart,
    removeFromCart,
    updateCartItemQuantity
} from '../controllers/cartController.js';

const router = express.Router();

// All cart routes should be protected.
// Use the correctly imported authMiddleware function.
router.use(authMiddleware);

// POST request to add an item to the cart
router.post('/', addToCart);

// GET request to fetch the user's cart
router.get('/', getCart);

// DELETE request to remove an item from the cart by its product ID
router.delete('/:productId', removeFromCart);

// PUT request to update the quantity of an item in the cart
router.put('/', updateCartItemQuantity);

export default router;