

// src/components/ProductSearch.js
import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import '../styles/product.css';

const ProductSearch = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('query');
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!query) {
            setProducts([]);
            setLoading(false);
            return;
        }

        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await fetch(`http://localhost:5000/api/products/search?q=${encodeURIComponent(query)}`);
                if (!res.ok) {
                    throw new Error('Failed to fetch products');
                }
                const data = await res.json();
                setProducts(data);
                setError(null);
            } catch (err) {
                setError('An error occurred while fetching products.');
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [query]);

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
            navigate('/checkout', { state: { product: product, quantity: 1, isSingleItem: true } });
        }
    };

    if (loading) {
        return <div className="loading-message">Loading products...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    return (
        <div className="product-page-container">
            <h2 className="page-title">Search Results for "{query}"</h2>
            {products.length === 0 && <p style={{ textAlign: 'center' }}>No products found matching your search.</p>}
            <div className="product-grid">
                {products.map(p => (
                    <div key={p._id} className="product-card">
                        <div className="product-image-container">
                            <img src={p.image} alt={p.name} />
                        </div>
                        <div className="product-info">
                            <h4 className="product-name">{p.name}</h4>
                            <p className="product-price">₹{p.price}</p>
                        </div>
                        <div className="button-group">
                            <button className="action-btn add-to-cart" onClick={() => handleAction(p, 'cart')}>Add to Cart</button>
                            <button className="action-btn order-now" onClick={() => handleAction(p, 'order')}>Order Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductSearch;