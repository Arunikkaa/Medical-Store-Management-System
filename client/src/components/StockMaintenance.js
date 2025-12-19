







// // src/components/StockMaintenance.js
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../styles/admin.css';

// const StockMaintenance = ({ activeFilter }) => {
//     const [stockDetails, setStockDetails] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [editingProduct, setEditingProduct] = useState(null);
//     const [newExpiryDate, setNewExpiryDate] = useState('');
//     const [newStock, setNewStock] = useState('');
//     const [newPrice, setNewPrice] = useState('');
//     const [searchQuery, setSearchQuery] = useState('');

//     const navigate = useNavigate();

//     const fetchStockDetails = async () => {
//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('You must be logged in to access this page.');
//             navigate('/login');
//             return;
//         }

//         try {
//             setLoading(true);
//             const res = await fetch('http://localhost:5000/api/admin/stock-details', {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             });

//             if (res.ok) {
//                 const data = await res.json();
//                 setStockDetails(data);
//             } else if (res.status === 401 || res.status === 403) {
//                 alert('Unauthorized access. Redirecting to login.');
//                 localStorage.removeItem('token');
//                 navigate('/login');
//             } else {
//                 const errorData = await res.json();
//                 setError(errorData.msg || 'Failed to fetch stock details.');
//             }
//         } catch (err) {
//             console.error('Error fetching stock details:', err);
//             setError('An error occurred while fetching data.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchStockDetails();
//     }, [navigate]);

//     const startEditing = (product) => {
//         setEditingProduct(product);
//         setNewStock(product.stock);
//         setNewPrice(product.price);
//         if (product.expiryDate) {
//             const date = new Date(product.expiryDate);
//             const formattedDate = date.toISOString().substring(0, 10);
//             setNewExpiryDate(formattedDate);
//         } else {
//             setNewExpiryDate('');
//         }
//     };

//     const cancelEditing = () => {
//         setEditingProduct(null);
//         setNewStock('');
//         setNewPrice('');
//         setNewExpiryDate('');
//     };

//     const handleUpdate = async (productId) => {
//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('Please log in to update product details.');
//             navigate('/login');
//             return;
//         }

//         const stockValue = parseInt(newStock, 10);
//         const priceValue = parseFloat(newPrice);

//         if (isNaN(stockValue) || stockValue < 0) {
//             alert('Please enter a valid non-negative number for stock.');
//             return;
//         }
//         if (isNaN(priceValue) || priceValue < 0) {
//             alert('Please enter a valid non-negative number for price.');
//             return;
//         }
        
//         const updateBody = {};
//         if (newStock !== editingProduct.stock) {
//             updateBody.stock = stockValue;
//         }
//         if (newPrice !== editingProduct.price) {
//             updateBody.price = priceValue;
//         }
//         // Updated logic to handle expiry date
//         if (newExpiryDate !== (editingProduct.expiryDate ? new Date(editingProduct.expiryDate).toISOString().substring(0, 10) : '')) {
//             updateBody.expiryDate = newExpiryDate ? new Date(newExpiryDate) : null;
//         }

//         if (Object.keys(updateBody).length === 0) {
//             alert('No changes to save.');
//             cancelEditing();
//             return;
//         }

//         try {
//             const res = await fetch(`http://localhost:5000/api/admin/products/${productId}`, {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     Authorization: `Bearer ${token}`
//                 },
//                 body: JSON.stringify(updateBody)
//             });

//             if (res.ok) {
//                 alert('Product updated successfully!');
//                 cancelEditing();
//                 fetchStockDetails();
//             } else if (res.status === 401 || res.status === 403) {
//                 alert('Unauthorized to update. Please log in as admin.');
//                 localStorage.removeItem('token');
//                 navigate('/login');
//             } else {
//                 const errorData = await res.json();
//                 alert(`Failed to update product: ${errorData.msg || res.statusText}`);
//             }
//         } catch (error) {
//             console.error('Error updating product:', error);
//             alert('An error occurred while updating the product.');
//         }
//     };

//     const handleDeleteProduct = async (productId) => {
//         if (!window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
//             return;
//         }

//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('Please log in to delete products.');
//             navigate('/login');
//             return;
//         }

//         try {
//             const res = await fetch(`http://localhost:5000/api/admin/products/${productId}`, {
//                 method: 'DELETE',
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             });

//             if (res.ok) {
//                 alert('Product deleted successfully!');
//                 fetchStockDetails();
//             } else if (res.status === 401 || res.status === 403) {
//                 alert('Unauthorized to delete products. Please log in as admin.');
//                 localStorage.removeItem('token');
//                 navigate('/login');
//             } else {
//                 const errorData = await res.json();
//                 alert(`Failed to delete product: ${errorData.msg || res.statusText}`);
//             }
//         } catch (error) {
//             console.error('Error deleting product:', error);
//             alert('An error occurred while deleting the product.');
//         }
//     };

//     const isExpired = (expiryDate) => {
//         if (!expiryDate) return false;
//         const today = new Date();
//         today.setHours(0, 0, 0, 0); 
//         const expiration = new Date(expiryDate);
//         expiration.setHours(0, 0, 0, 0); 
//         return expiration < today;
//     };
    
//     const isExpiringSoon = (expiryDate) => {
//         if (!expiryDate) return false;
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);
//         const expiration = new Date(expiryDate);
//         expiration.setHours(0, 0, 0, 0);
//         const soon = new Date();
//         soon.setDate(today.getDate() + 30);
//         soon.setHours(0, 0, 0, 0);
//         return expiration > today && expiration <= soon;
//     };

//     const filteredAndSearchedProducts = stockDetails.filter(product => {
//         const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        
//         const isLowStock = product.stock <= 9;
//         const isExpiring = isExpiringSoon(product.expiryDate);

//         if (activeFilter === 'lowStock') {
//             return matchesSearch && isLowStock;
//         }
//         if (activeFilter === 'expiringSoon') {
//             return matchesSearch && isExpiring;
//         }
//         return matchesSearch;
//     });

//     if (loading) return <div className="admin-container"><p>Loading stock details...</p></div>;
//     if (error) return <div className="admin-container"><p style={{ color: 'red' }}>Error: {error}</p></div>;

//     return (
//         <div className="stock-maintenance-container">
//             <h2 className="section-title">Product Stock Details</h2>
//             <div className="search-bar">
//                 <input
//                     type="text"
//                     placeholder="Search products by name..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className="search-input"
//                 />
//             </div>
//             <div className="stock-list">
//                 {filteredAndSearchedProducts.length === 0 ? (
//                     <p>No products found matching your search or filter.</p>
//                 ) : (
//                     filteredAndSearchedProducts.map(product => {
//                         const isProductExpired = isExpired(product.expiryDate);
//                         const isProductExpiringSoon = isExpiringSoon(product.expiryDate);
//                         let dateColor = 'green';
//                         let expiringText = '';

//                         if (isProductExpired) {
//                             dateColor = 'red';
//                             expiringText = '(Expired)';
//                         } else if (isProductExpiringSoon) {
//                             dateColor = 'orange';
//                             expiringText = '(Expiring Soon)';
//                         }

//                         return (
//                             <div key={product._id} className="stock-item">
//                                 <img src={product.image} alt={product.name} className="product-image" />
//                                 <div className="product-info">
//                                     <h3 className="product-name">{product.name}</h3>
//                                     <p>Price: ₹{product.price.toFixed(2)}</p>
//                                     <p>
//                                         Stock: <span className="stock-count">{product.stock}</span>
//                                         {product.stock < 10 && (
//                                             <span style={{ color: 'red', marginLeft: '10px' }}>(Quantity is low!)</span>
//                                         )}
//                                     </p>
//                                     <p>
//                                         Expiry Date: 
//                                         <span style={{ fontWeight: 'bold', marginLeft: '5px', color: dateColor }}>
//                                             {product.expiryDate ? new Date(product.expiryDate).toLocaleDateString('en-GB') : 'N/A'}
//                                             {expiringText && <span style={{ marginLeft: '5px', fontStyle: 'italic', fontSize: '0.9em' }}>{expiringText}</span>}
//                                         </span>
//                                     </p>
//                                 </div>
//                                 <div className="product-actions">
//                                     {editingProduct && editingProduct._id === product._id ? (
//                                         <div className="edit-form">
//                                             <input
//                                                 type="number"
//                                                 value={newStock}
//                                                 onChange={(e) => setNewStock(e.target.value)}
//                                                 placeholder="Update Stock"
//                                             />
//                                             <input
//                                                 type="number"
//                                                 value={newPrice}
//                                                 onChange={(e) => setNewPrice(e.target.value)}
//                                                 placeholder="Update Price"
//                                             />
//                                             <input
//                                                 type="date"
//                                                 value={newExpiryDate}
//                                                 onChange={(e) => setNewExpiryDate(e.target.value)}
//                                                 placeholder="Set Expiry Date"
//                                             />
//                                             <button className="action-button save-button" onClick={() => handleUpdate(product._id)}>Save</button>
//                                             <button className="action-button cancel-button" onClick={cancelEditing}>Cancel</button>
//                                         </div>
//                                     ) : (
//                                         <>
//                                             <button 
//                                                 className="action-button update-button" 
//                                                 onClick={() => startEditing(product)}
//                                             >
//                                                 Update Details
//                                             </button>
//                                             <button 
//                                                 className="action-button delete-button" 
//                                                 onClick={() => handleDeleteProduct(product._id)}
//                                             >
//                                                 Delete
//                                             </button>
//                                         </>
//                                     )}
//                                 </div>
//                             </div>
//                         );
//                     })
//                 )}
//             </div>
//             {activeFilter === 'all' && (
//                 <div className="add-product-section">
//                     <button 
//                         className="action-button add-product-button"
//                         onClick={() => navigate('/add-product')}
//                     >
//                         Add New Product
//                     </button>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default StockMaintenance;

// src/components/StockMaintenance.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const StockMaintenance = ({ activeFilter }) => {
  const [stockDetails, setStockDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newExpiryDate, setNewExpiryDate] = useState("");
  const [newStock, setNewStock] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const fetchStockDetails = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to access this page.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/admin/stock-details", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setStockDetails(data);
      } else if (res.status === 401 || res.status === 403) {
        alert("Unauthorized access. Redirecting to login.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        const errorData = await res.json();
        setError(errorData.msg || "Failed to fetch stock details.");
      }
    } catch (err) {
      console.error("Error fetching stock details:", err);
      setError("An error occurred while fetching data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockDetails();
  }, [navigate]);

  const startEditing = (product) => {
    setEditingProduct(product);
    setNewStock(product.stock);
    setNewPrice(product.price);
    if (product.expiryDate) {
      const date = new Date(product.expiryDate);
      const formattedDate = date.toISOString().substring(0, 10);
      setNewExpiryDate(formattedDate);
    } else {
      setNewExpiryDate("");
    }
  };

  const cancelEditing = () => {
    setEditingProduct(null);
    setNewStock("");
    setNewPrice("");
    setNewExpiryDate("");
  };

  const handleUpdate = async (productId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to update product details.");
      navigate("/login");
      return;
    }

    const stockValue = parseInt(newStock, 10);
    const priceValue = parseFloat(newPrice);

    if (isNaN(stockValue) || stockValue < 0) {
      alert("Please enter a valid non-negative number for stock.");
      return;
    }
    if (isNaN(priceValue) || priceValue < 0) {
      alert("Please enter a valid non-negative number for price.");
      return;
    }

    const updateBody = {};
    if (newStock !== editingProduct.stock) {
      updateBody.stock = stockValue;
    }
    if (newPrice !== editingProduct.price) {
      updateBody.price = priceValue;
    }
    if (
      newExpiryDate !==
      (editingProduct.expiryDate
        ? new Date(editingProduct.expiryDate).toISOString().substring(0, 10)
        : "")
    ) {
      updateBody.expiryDate = newExpiryDate ? new Date(newExpiryDate) : null;
    }

    if (Object.keys(updateBody).length === 0) {
      alert("No changes to save.");
      cancelEditing();
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/products/${productId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updateBody),
        }
      );

      if (res.ok) {
        alert("Product updated successfully!");
        cancelEditing();
        fetchStockDetails();
      } else if (res.status === 401 || res.status === 403) {
        alert("Unauthorized to update. Please log in as admin.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        const errorData = await res.json();
        alert(`Failed to update product: ${errorData.msg || res.statusText}`);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("An error occurred while updating the product.");
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this product? This action cannot be undone."
      )
    ) {
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to delete products.");
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/products/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.ok) {
        alert("Product deleted successfully!");
        fetchStockDetails();
      } else if (res.status === 401 || res.status === 403) {
        alert("Unauthorized to delete products. Please log in as admin.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        const errorData = await res.json();
        alert(`Failed to delete product: ${errorData.msg || res.statusText}`);
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("An error occurred while deleting the product.");
    }
  };

  const isExpired = (expiryDate) => {
    if (!expiryDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiration = new Date(expiryDate);
    expiration.setHours(0, 0, 0, 0);
    return expiration < today;
  };

  const isExpiringSoon = (expiryDate) => {
    if (!expiryDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiration = new Date(expiryDate);
    expiration.setHours(0, 0, 0, 0);
    const soon = new Date();
    soon.setDate(today.getDate() + 30);
    soon.setHours(0, 0, 0, 0);
    return expiration > today && expiration <= soon;
  };

  const filteredAndSearchedProducts = stockDetails.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const isLowStock = product.stock <= 9;
    const isExpiring = isExpiringSoon(product.expiryDate);
    const isExpiredProduct = isExpired(product.expiryDate);

    if (activeFilter === "lowStock") {
      return matchesSearch && isLowStock;
    }
    if (activeFilter === "expiringSoon") {
      return matchesSearch && isExpiring;
    }
    if (activeFilter === "expired") {
      return matchesSearch && isExpiredProduct;
    }
    return matchesSearch;
  });

  if (loading)
    return (
      <div className="admin-container">
        <p>Loading stock details...</p>
      </div>
    );
  if (error)
    return (
      <div className="admin-container">
        <p style={{ color: "red" }}>Error: {error}</p>
      </div>
    );

  return (
    <div className="stock-maintenance-container">


      {/* Top bar with search + add product */}
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search products by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {activeFilter === "all" && (
          <button
            className="add-product-button"
            onClick={() => navigate("/add-product")}
          >
            + Add New Product
          </button>
        )}
      </div>

      {/* Product list */}
      <div className="stock-list">
        {filteredAndSearchedProducts.length === 0 ? (
          <p>No products found matching your search or filter.</p>
        ) : (
          filteredAndSearchedProducts.map((product) => {
            const isProductExpired = isExpired(product.expiryDate);
            const isProductExpiringSoon = isExpiringSoon(product.expiryDate);
            let dateColor = "green";
            let expiringText = "";

            if (isProductExpired) {
              dateColor = "red";
              expiringText = "(Expired)";
            } else if (isProductExpiringSoon) {
              dateColor = "orange";
              expiringText = "(Expiring Soon)";
            }

            return (
              <div
                key={product._id}
                className={`product-card ${
                  isProductExpired ? "expired-border" : ""
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">₹{product.price.toFixed(2)}</p>
                  <p>
                    Stock: <span className="stock-count">{product.stock}</span>
                    {product.stock < 10 && (
                      <span className="low-stock">(Low!)</span>
                    )}
                  </p>
                  <p className="expiry">
                    Expiry:{" "}
                    <span style={{ fontWeight: "bold", color: dateColor }}>
                      {product.expiryDate
                        ? new Date(product.expiryDate).toLocaleDateString(
                            "en-GB"
                          )
                        : "N/A"}
                      {expiringText && (
                        <span
                          style={{
                            marginLeft: "5px",
                            fontStyle: "italic",
                            fontSize: "0.9em",
                          }}
                        >
                          {expiringText}
                        </span>
                      )}
                    </span>
                  </p>
                </div>
                <div className="product-actions">
                  {editingProduct && editingProduct._id === product._id ? (
                    <div className="edit-form">
                      <input
                        type="number"
                        value={newStock}
                        onChange={(e) => setNewStock(e.target.value)}
                        placeholder="Update Stock"
                      />
                      <input
                        type="number"
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        placeholder="Update Price"
                      />
                      <input
                        type="date"
                        value={newExpiryDate}
                        onChange={(e) => setNewExpiryDate(e.target.value)}
                        placeholder="Set Expiry Date"
                      />
                      <button
                        className="action-button save-button"
                        onClick={() => handleUpdate(product._id)}
                      >
                        Save
                      </button>
                      <button
                        className="action-button cancel-button"
                        onClick={cancelEditing}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        className="action-button update-button"
                        onClick={() => startEditing(product)}
                      >
                        Update
                      </button>
                      <button
                        className="action-button delete-button"
                        onClick={() => handleDeleteProduct(product._id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StockMaintenance;
