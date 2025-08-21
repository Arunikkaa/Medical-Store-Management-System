


// src/components/Orders.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/orders.css';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('Please log in to view your orders.');
                navigate('/login');
                return;
            }

            try {
                const res = await fetch('http://localhost:5000/api/orders', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (res.ok) {
                    const data = await res.json();
                    if (data.orders && Array.isArray(data.orders)) {
                        setOrders(data.orders);
                    } else {
                        console.error('API response is not an array:', data);
                        setError('Failed to fetch orders due to an unexpected data format.');
                    }
                } else if (res.status === 401) {
                    alert('Session expired. Please log in again.');
                    localStorage.removeItem('token');
                    navigate('/login');
                } else {
                    const errorData = await res.json();
                    setError(errorData.msg || 'Failed to fetch orders.');
                }
            } catch (err) {
                console.error('Error fetching orders:', err);
                setError('An error occurred while fetching your orders.');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [navigate]);

    if (loading) {
        return <div className="orders-container"><p>Loading your order history...</p></div>;
    }

    if (error) {
        return <div className="orders-container"><p className="error-message">{error}</p></div>;
    }

    if (orders.length === 0) {
        return <div className="orders-container"><p>You have no past orders.</p></div>;
    }

    return (
        <div className="orders-container">
            <h1 className="orders-title">Your Order History</h1>
            {orders.map(order => (
                <div key={order._id} className="order-card">
                    <div className="order-header">
                        <p><strong>Order ID:</strong> {order._id}</p>
                        <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                        <p><strong>Total Amount:</strong> ₹{order.amount?.toFixed(2) || 'N/A'}</p>
                    </div>
                    
                    {order.deliveryDetails && (
                        <div className="order-details-section">
                            <h4>Delivery Details</h4>
                            <p><strong>Name:</strong> {order.deliveryDetails.name}</p>
                            <p><strong>Phone:</strong> {order.deliveryDetails.phone}</p>
                            <p><strong>Address:</strong> {order.deliveryDetails.address}</p>
                        </div>
                    )}

                    <div className="order-items-section">
                        <h4>Ordered Products</h4>
                        {order.items.map((item, index) => (
                            <div key={item.product || index} className="order-item">
                                <img src={item.image} alt={item.name} className="order-item-image" />
                                <div className="order-item-info">
                                    <p className="order-item-name">{item.name}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <p>Price: ₹{item.price?.toFixed(2) || 'N/A'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Orders;