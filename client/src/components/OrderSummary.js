









// src/components/OrderSummary.js

import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import '../styles/sum.css';

const OrderSummary = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [userDetails, setUserDetails] = useState(null);
    const invoiceRef = useRef();

    useEffect(() => {
        const orderData = location.state?.order;
        const userData = location.state?.userDetails;

        if (!orderData || !userData) {
            alert('No order data found. Redirecting to order history.');
            navigate('/orders');
        } else {
            setOrder(orderData);
            setUserDetails(userData);
        }
    }, [location.state, navigate]);

    const handleDownloadInvoice = () => {
        const element = invoiceRef.current;
        const opt = {
            margin: 0.5,
            filename: `invoice_${order._id}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        html2pdf().from(element).set(opt).save();
    };

    if (!order || !userDetails) {
        return <div className="orders-container"><p>Loading order summary...</p></div>;
    }

    return (
        <div className="orders-container">
            <div className="order-bill-card" ref={invoiceRef}>
                <h1 className="company-name">Velavaa Medical</h1>
                <br />

                <div className="bill-header-details">
                    <div className="order-info">
                        <p><strong>Invoice No:</strong> {order._id}</p>
                        <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="customer-info">
                        <p><strong>Name:</strong> {userDetails.name}</p>
                        <p><strong>Phone:</strong> {userDetails.phone}</p>
                        <p><strong>Address:</strong> {userDetails.address}</p>
                    </div>
                </div>

                <hr className="bill-divider" />

                <div className="bill-items-table">
                    <table>
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Product Name</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.items.map((item, index) => {
                                // Add a safeguard to ensure item.product and item.product.price exist
                                const productName = item.product?.name || item.name || 'Unknown Product';
                                const productPrice = item.product?.price || item.price || 0;
                                const productQuantity = item.quantity || 0;
                                const total = productPrice * productQuantity;

                                return (
                                    <tr key={item.product?._id || index}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <div className="item-details-cell">
                                                <img src={item.product?.image || item.image || ''} alt={productName} className="item-image-thumbnail" />
                                                <span>{productName}</span>
                                            </div>
                                        </td>
                                        <td>{productQuantity}</td>
                                        <td>₹{Number(productPrice).toFixed(2)}</td>
                                        <td>₹{Number(total).toFixed(2)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <hr className="bill-divider" />

                <div className="bill-total-section">
                    <p><strong>Order Total:</strong></p>
                    <p className="total-amount">₹{Number(order.amount).toFixed(2)}</p>
                </div>
            </div>
            
            <div className="center-button-container">
                <button
                    className="download-invoice-btn"
                    onClick={handleDownloadInvoice}
                >
                    Download Invoice
                </button>
            </div>
        </div>
    );
};

export default OrderSummary;