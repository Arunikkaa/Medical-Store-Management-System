
// controllers/cartController.js
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// --- Add an item to the cart ---
export const addToCart = async (req, res) => {
    const userId = req.user._id;
    const { productId } = req.body;

    try {
        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

        if (itemIndex > -1) {
            // Item exists, increase quantity
            cart.items[itemIndex].quantity += 1;
        } else {
            // Item does not exist, add it
            const productExists = await Product.findById(productId);
            if (!productExists) {
                return res.status(404).json({ msg: 'Product not found.' });
            }
            cart.items.push({ product: productId, quantity: 1 });
        }

        await cart.save();
        
        // Fetch and populate the cart to return full details to the client
        const updatedCart = await Cart.findOne({ userId }).populate('items.product');

        // The response msg can be more specific, but "Added to cart" is fine
        res.status(200).json({ msg: 'Added to cart', cart: updatedCart });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ msg: 'Server error while adding to cart.' });
    }
};

// --- Get the user's cart ---
export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id }).populate('items.product');
        // Return an empty items array if cart doesn't exist
        res.status(200).json(cart || { items: [] });
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ msg: 'Server error while fetching cart.' });
    }
};

// --- Remove a specific item from the cart ---
export const removeFromCart = async (req, res) => {
    const userId = req.user._id;
    const { productId } = req.params;

    try {
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ msg: 'Cart not found for this user.' });
        }

        const initialItemCount = cart.items.length;
        // Filter out the item to be removed
        cart.items = cart.items.filter(item => item.product.toString() !== productId);

        if (cart.items.length === initialItemCount) {
            return res.status(404).json({ msg: 'Product not found in cart.' });
        }

        await cart.save();
        const updatedCart = await Cart.findOne({ userId }).populate('items.product');

        res.status(200).json({ msg: 'Item removed from cart successfully.', cart: updatedCart });
    } catch (error) {
        console.error('Error removing item from cart:', error);
        res.status(500).json({ msg: 'Server error while removing item from cart.' });
    }
};

// --- Update the quantity of a specific item in the cart ---
export const updateCartItemQuantity = async (req, res) => {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    if (quantity === undefined || quantity < 0) {
        return res.status(400).json({ msg: 'Quantity must be a non-negative number.' });
    }

    try {
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ msg: 'Cart not found.' });
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

        if (itemIndex === -1) {
            return res.status(404).json({ msg: 'Product not found in cart.' });
        }

        if (quantity === 0) {
            cart.items.splice(itemIndex, 1);
        } else {
            cart.items[itemIndex].quantity = quantity;
        }

        await cart.save();
        const updatedCart = await Cart.findOne({ userId }).populate('items.product');

        res.status(200).json({ msg: 'Item quantity updated successfully.', cart: updatedCart });
    } catch (error) {
        console.error('Error updating cart item quantity:', error);
        res.status(500).json({ msg: 'Server error while updating item quantity.' });
    }
};