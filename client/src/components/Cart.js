





// src/components/Cart.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Make sure you have installed axios: npm install axios
import '../styles/cart.css';
import ImageModal from './ImageModal';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modalImage, setModalImage] = useState(null);
    const navigate = useNavigate();

    // Fetches the user's cart from the backend
    const fetchCart = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                // If there's no token, the user isn't logged in.
                setCartItems([]);
                setLoading(false);
                return;
            }
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/cart', config);
            setCartItems(data.items);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching cart:', err);
            setError('Failed to fetch cart. Please try again.');
            setLoading(false);
        }
    };

    // Handles removing an item from the cart
    const handleRemoveItem = async (productId) => {
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };
            await axios.delete(`http://localhost:5000/api/cart/${productId}`, config);
            // After successful removal, re-fetch the cart to update the UI
            fetchCart();
        } catch (err) {
            console.error('Error removing item:', err);
            setError('Failed to remove item.');
        }
    };

    // Handles increasing or decreasing the quantity of an item
    const handleQuantityChange = async (productId, delta) => {
        const item = cartItems.find(i => i.product?._id === productId);
        if (!item) return;

        const newQuantity = item.quantity + delta;

        if (newQuantity <= 0) {
            handleRemoveItem(productId);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            };
            const body = { productId, quantity: newQuantity };
            await axios.put('http://localhost:5000/api/cart', body, config);
            // After successful update, re-fetch the cart
            fetchCart();
        } catch (err) {
            console.error('Error updating quantity:', err);
            setError('Failed to update quantity.');
        }
    };

    // Navigates to the checkout page with all cart items
    const handleCheckout = () => {
        if (cartItems.length > 0) {
            navigate('/checkout', { state: { cart: cartItems } });
        } else {
            alert('Your cart is empty!');
        }
    };

    // Navigates to the checkout page with a single item
    const handleOrderSingleItem = (item) => {
        if (item && item.product) {
            navigate('/checkout', { state: { product: item.product, quantity: item.quantity, isSingleItem: true } });
        }
    };

    // Calculates the total price of all items in the cart
    const calculateTotal = () => {
        return cartItems.reduce((acc, item) => {
            const price = item.product?.price || 0;
            const quantity = item.quantity || 0;
            return acc + (price * quantity);
        }, 0).toFixed(2);
    };

    // Modal functions for image preview
    const openModal = (imageUrl) => {
        setModalImage(imageUrl);
    };

    const closeModal = () => {
        setModalImage(null);
    };

    useEffect(() => {
        fetchCart();
    }, [navigate]);

    if (loading) return <div className="page-container"><p className="page-title">Loading cart...</p></div>;
    if (error) return <div className="page-container"><p className="page-title" style={{ color: 'red' }}>Error: {error}</p></div>;

    return (
        <div className="page-container">
            <div className="cart-items-section">
                <h2 className="page-title">Your Cart</h2>
                {cartItems.length === 0 ? (
                    <p className="empty-cart-message">Your cart is empty.</p>
                ) : (
                    cartItems.map((item, index) => (
                        <div key={item.product?._id || index} className="item-card">
                            {item.product?.image && (
                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="item-image"
                                    onClick={() => openModal(item.product.image)}
                                />
                            )}
                            <div className="item-details">
                                <p className="item-name">{item.product?.name || 'Unknown Product'}</p>
                                <p className="item-price">₹{((item.product?.price || 0) * (item.quantity || 1)).toFixed(2)}</p>
                                <div className="item-actions">
                                    <div className="quantity-controls">
                                        <button
                                            className="quantity-btn"
                                            onClick={() => handleQuantityChange(item.product?._id, -1)}
                                            disabled={item.quantity <= 1 || !item.product?._id}
                                        >
                                            -
                                        </button>
                                        <span className="item-quantity">{item.quantity || 1}</span>
                                        <button
                                            className="quantity-btn"
                                            onClick={() => handleQuantityChange(item.product?._id, 1)}
                                            disabled={!item.product?._id}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => handleRemoveItem(item.product?._id)}
                                        disabled={!item.product?._id}
                                    >
                                        Remove
                                    </button>
                                    <button
                                        className="remove-btn order-single-btn"
                                        onClick={() => handleOrderSingleItem(item)}
                                        disabled={!item.product?._id}
                                    >
                                        Order Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {cartItems.length > 0 && (
                <div className="cart-summary">
                    <h3 className="cart-total-heading">Subtotal ({cartItems.length} items)</h3>
                    <p className="total-amount">₹{calculateTotal()}</p>
                    <button className="action-btn checkout-btn" onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                </div>
            )}
            <ImageModal imageUrl={modalImage} onClose={closeModal} />
        </div>
    );
};

export default Cart;