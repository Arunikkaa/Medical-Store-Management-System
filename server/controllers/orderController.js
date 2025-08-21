

















// controllers/orderController.js
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
    try {
        const { items, deliveryDetails } = req.body; 
        let orderItems = [];
        let total = 0;

        // Determine order items either from request body or user's cart
        if (items && items.length > 0) {
            for (const item of items) {
                const product = await Product.findById(item.productId);
                if (!product) {
                    return res.status(404).json({ msg: `Product with ID ${item.productId} not found.` });
                }
                if (product.stock < item.quantity) {
                    return res.status(400).json({ msg: `Insufficient stock for product: ${product.name}. Available: ${product.stock}, Ordered: ${item.quantity}` });
                }
                orderItems.push({
                    product: product._id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    quantity: item.quantity
                });
                total += product.price * item.quantity;
            }
        } else {
            const cart = await Cart.findOne({ userId: req.user._id }).populate('items.product');
            if (!cart || cart.items.length === 0) {
                return res.status(400).json({ msg: 'Cart empty, cannot create order.' });
            }

            for (const cartItem of cart.items) {
                const product = cartItem.product;
                if (!product || !product.price) {
                    return res.status(400).json({ msg: `Invalid product in cart with ID: ${cartItem.product?._id}.` });
                }
                if (product.stock < cartItem.quantity) {
                    return res.status(400).json({ msg: `Insufficient stock for product: ${product.name}. Available: ${product.stock}, Ordered: ${cartItem.quantity}` });
                }
                orderItems.push({
                    product: product._id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    quantity: cartItem.quantity
                });
                total += product.price * cartItem.quantity;
            }
        }

        if (orderItems.length === 0) {
            return res.status(400).json({ msg: 'No valid products to create an order.' });
        }

        // Create the order
        const order = new Order({ 
            userId: req.user._id, 
            items: orderItems, 
            amount: total, 
            deliveryDetails 
        });
        await order.save();

        // Update user delivery details
        await User.findByIdAndUpdate(req.user._id, {
            name: deliveryDetails.name,
            phone: deliveryDetails.phone,
            address: deliveryDetails.address
        }, { new: true });
        
        // Decrease product stock and clear cart (if applicable)
        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
        }
        
        if (!items) { // Only clear the cart if the order came from there
            await Cart.findOneAndUpdate({ userId: req.user._id }, { items: [] });
        }

        res.status(201).json({ order });

    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ msg: 'Server error: ' + error.message });
    }
};

// --- GET ORDERS ---
export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id })
            .sort({ createdAt: -1 });
            // .populate('items.product'); // Population is no longer needed since the data is embedded

        res.status(200).json({ orders });
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ msg: 'Server error: ' + error.message });
    }
};