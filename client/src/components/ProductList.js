// src/components/ProductList.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/product.css';

const ProductList = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedRange, setSelectedRange] = useState(null);
  const [sortOrder, setSortOrder] = useState("");

  // Fetch products by category
  useEffect(() => {
    fetch(`http://localhost:5000/api/products/category/${encodeURIComponent(categoryName)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.error('Error fetching products:', err));
  }, [categoryName]);

  // Price filter
  const handlePriceFilter = (min, max) => {
    setSelectedRange([min, max]);
    setFilteredProducts(products.filter(p => p.price >= min && p.price <= max));
  };

  const resetFilter = () => {
    setFilteredProducts(products);
    setSelectedRange(null);
  };

  // Sorting
  const handleSort = (order) => {
    setSortOrder(order);
    let sorted = [...filteredProducts];
    if (order === "low-high") sorted.sort((a, b) => a.price - b.price);
    if (order === "high-low") sorted.sort((a, b) => b.price - a.price);
    setFilteredProducts(sorted);
  };

  // Cart / Order actions
  const handleAction = async (product, type) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in first.');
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
          alert('Session expired, login again.');
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          const err = await res.json();
          alert(err.msg || 'Failed to add to cart');
        }
      } catch {
        alert('Error adding to cart.');
      }
    } else if (type === 'order') {
      navigate('/checkout', { state: { product, quantity: 1, isSingleItem: true } });
    }
  };

  return (
    <div className="product-page-wrapper">
      <div className="product-layout">
        
        {/* Sidebar */}
        <aside className="filter-sidebar">
          <h3 className="filter-title">Filter by Price</h3>
          <button
            className={`filter-btn ${selectedRange?.[1] === 100 ? "active" : ""}`}
            onClick={() => handlePriceFilter(0, 100)}
          >
            ₹0 - ₹100
          </button>
          <button
            className={`filter-btn ${selectedRange?.[1] === 200 ? "active" : ""}`}
            onClick={() => handlePriceFilter(100, 200)}
          >
            ₹100 - ₹200
          </button>
          <button
            className={`filter-btn ${selectedRange?.[1] === 500 ? "active" : ""}`}
            onClick={() => handlePriceFilter(200, 500)}
          >
            ₹200 - ₹500
          </button>
          <button
            className={`filter-btn ${selectedRange?.[1] === 1000 ? "active" : ""}`}
            onClick={() => handlePriceFilter(500, 1000)}
          >
            ₹500 - ₹1000
          </button>
          <button className="filter-btn clear-filter" onClick={resetFilter}>
            Clear Filter
          </button>
        </aside>

        {/* Products Section */}
        <div className="product-page-container">
          <div className="product-header">
            <h2 className="page-title">{categoryName} Products</h2>
            <select
              className="sort-dropdown"
              value={sortOrder}
              onChange={(e) => handleSort(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>

          {/* No products message */}
          {filteredProducts.length === 0 && (
            <p className="no-products">No products found in this range.</p>
          )}

          {/* Product Grid */}
          <div className="product-grid">
            {filteredProducts.map(p => (
              <div key={p._id} className="product-card">
                <div className="product-image-container">
                  <img src={p.image} alt={p.name} />
                </div>
                <div className="product-info">
                  <h4 className="product-name">{p.name}</h4>
                  <p className="product-price">₹{p.price}</p>
                </div>
                <div className="button-group">
                  <button
                    className="action-btn add-to-cart"
                    onClick={() => handleAction(p, 'cart')}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="action-btn order-now"
                    onClick={() => handleAction(p, 'order')}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductList;
