// src/components/Checkout.js
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/cart.css';
import ImageModal from './ImageModal';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [modalImage, setModalImage] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deliveryDetails, setDeliveryDetails] = useState({
        name: '',
        phone: '',
        address: ''
    });

    useEffect(() => {
        const fetchCart = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('Please log in to checkout.');
                navigate('/login');
                return;
            }

            if (location.state?.isSingleItem) {
                const { product, quantity } = location.state;
                if (product) {
                    setCartItems([{ product, quantity }]);
                    setLoading(false);
                    return;
                }
            }

            try {
                const res = await fetch('http://localhost:5000/api/cart', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (res.ok) {
                    const data = await res.json();
                    setCartItems(data.items);
                    if (data.userDetails) {
                        setDeliveryDetails(data.userDetails);
                    }
                    if (data.items.length === 0) {
                        alert('No items to checkout. Redirecting to cart.');
                        navigate('/cart');
                    }
                } else {
                    const errorData = await res.json();
                    alert(`Failed to fetch cart: ${errorData.msg}`);
                    navigate('/cart');
                }
            } catch (error) {
                console.error('Error fetching cart:', error);
                alert('An error occurred while fetching your cart.');
                navigate('/cart');
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, [location.state, navigate]);

    const handleQuantityChange = (productId, delta) => {
        setCartItems(prevItems => {
            const newItems = prevItems.map(item => {
                if (item.product?._id === productId) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
            return newItems;
        });
    };

    const calculateTotal = () => {
        return cartItems.reduce((sum, item) => {
            const price = item.product?.price || 0;
            const quantity = item.quantity || 0;
            return sum + (price * quantity);
        }, 0).toFixed(2);
    };

    const handleDetailChange = (e) => {
        const { name, value } = e.target;
        setDeliveryDetails(prevDetails => ({ ...prevDetails, [name]: value }));
    };

    const handleConfirmOrder = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in to place an order.');
            navigate('/login');
            return;
        }

        if (cartItems.length === 0) {
            alert('Cannot place an empty order. Please add items.');
            return;
        }

        if (!deliveryDetails.name || !deliveryDetails.phone || !deliveryDetails.address) {
            alert('Please fill in all delivery details.');
            return;
        }

        const nameRegex = /^[a-zA-Z0-9.\s]+$/;
        if (!nameRegex.test(deliveryDetails.name)) {
            alert('Name should not contain special characters (only a full stop and space are allowed).');
            return;
        }

        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(deliveryDetails.phone)) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }

        setIsProcessing(true);

        try {
            const res = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    deliveryDetails: deliveryDetails,
                    items: cartItems.map(item => ({
                        productId: item.product._id,
                        quantity: item.quantity
                    }))
                })
            });

            if (res.ok) {
                const { order } = await res.json();
                alert('Order placed successfully! Redirecting to order summary.');
                // 🌟 Change: Navigate to OrderSummary with the new order details
                navigate('/order-summary', { state: { order, userDetails: deliveryDetails } });
            } else if (res.status === 401) {
                alert('Session expired. Please log in again.');
                localStorage.removeItem('token');
                navigate('/login');
            } else {
                const errorData = await res.json();
                alert(`Failed to place order: ${errorData.msg || res.statusText}`);
            }
        } catch (error) {
            console.error('Error placing order:', error);
            alert('An error occurred while placing your order.');
        } finally {
            setIsProcessing(false);
        }
    };

    const openModal = (imageUrl) => {
        setModalImage(imageUrl);
    };

    const closeModal = () => {
        setModalImage(null);
    };

    if (loading) {
        return <div className="page-container"><p>Loading order...</p></div>;
    }

    return (
        <div className="page-container">
            <div className="cart-items-section">
                <h2 className="page-title">Checkout</h2>
                {cartItems.length === 0 ? (
                    <p className="empty-cart-message">Your checkout list is empty.</p>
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
                                <p className="item-price">
                                    ₹{(item.product?.price * item.quantity).toFixed(2) || 'N/A'}
                                </p>
                                <div className="item-actions">
                                    <div className="quantity-controls">
                                        <button
                                            className="quantity-btn"
                                            onClick={() => handleQuantityChange(item.product?._id, -1)}
                                            disabled={item.quantity <= 1 || !item.product?._id}
                                        >
                                            -
                                        </button>
                                        <span className="item-quantity">{item.quantity}</span>
                                        <button
                                            className="quantity-btn"
                                            onClick={() => handleQuantityChange(item.product?._id, 1)}
                                            disabled={!item.product?._id}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}

                <div className="delivery-details-form">
                    <h3>Delivery Information</h3>
                    <div className="form-group">
                        <label htmlFor="name">Name:</label>
                        <input type="text" id="name" name="name" value={deliveryDetails.name} onChange={handleDetailChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Phone:</label>
                        <input type="text" id="phone" name="phone" value={deliveryDetails.phone} onChange={handleDetailChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address:</label>
                        <textarea id="address" name="address" value={deliveryDetails.address} onChange={handleDetailChange} required></textarea>
                    </div>
                </div>
            </div>

            {cartItems.length > 0 && (
                <div className="cart-summary">
                    <h3 className="cart-total-heading">Order Summary ({cartItems.length} items)</h3>
                    <p className="total-amount">₹{calculateTotal()}</p>
                    <button
                        onClick={handleConfirmOrder}
                        className="action-btn confirm-btn"
                        disabled={isProcessing || cartItems.length === 0}
                    >
                        {isProcessing ? 'Processing...' : 'Confirm Order'}
                    </button>
                </div>
            )}

            <ImageModal imageUrl={modalImage} onClose={closeModal} />
        </div>
    );
};

export default Checkout;