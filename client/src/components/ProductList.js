


// src/components/ProductList.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/product.css';

const ProductList = () => {
    const { categoryName } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:5000/api/products/category/${encodeURIComponent(categoryName)}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then((data) => {
                console.log("Fetched products:", data);
                setProducts(data);
            })
            .catch((err) => console.error('Error fetching products:', err));
    }, [categoryName]);

    const handleAction = async (product, type) => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in to perform this action.');
            navigate('/login');
            return;
        }

        if (type === 'cart') {
            try {
                const res = await fetch('http://localhost:5000/api/cart', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ productId: product._id })
                });

                if (res.ok) {
                    alert('Added to cart.');
                } else if (res.status === 401) {
                    alert('Session expired. Please log in again.');
                    localStorage.removeItem('token');
                    navigate('/login');
                } else {
                    const errorData = await res.json();
                    alert(`Failed to add to cart: ${errorData.msg || res.statusText}`);
                }
            } catch (error) {
                console.error('Error adding to cart:', error);
                alert('An error occurred while adding to cart.');
            }
        } else if (type === 'order') {
            // 🌟 MODIFIED: Navigate to checkout and pass the product object and a flag for single item
            navigate('/checkout', { state: { product: product, quantity: 1, isSingleItem: true } });
        }
    };

    return (
        <div className="product-container">
            <h2>{categoryName} Products</h2>
            {products.length === 0 && <p>No products found in this category.</p>}
            <div className="product-grid">
                {products.map(p => (
                    <div key={p._id} className="product-card">
                        <img src={p.image} alt={p.name} />
                        <h4>{p.name}</h4>
                        <p>₹{p.price}</p>
                        <button className="add-btn" onClick={() => handleAction(p, 'cart')}>Add to Cart</button>
                        <button className="order-btn" onClick={() => handleAction(p, 'order')}>Order</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;