// // src/components/Cart.js
// import React, { useEffect, useState } from 'react';
// import ReactDOM from 'react-dom';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import '../styles/cart.css';

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [modalImage, setModalImage] = useState(null);
//   const navigate = useNavigate();

//   const fetchCart = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setCartItems([]);
//         setLoading(false);
//         return;
//       }
//       const config = { headers: { Authorization: `Bearer ${token}` } };
//       const { data } = await axios.get('http://localhost:5000/api/cart', config);
//       setCartItems(data.items || []);
//       setLoading(false);
//     } catch (err) {
//       console.error('Error fetching cart:', err);
//       setError('Failed to fetch cart. Please try again.');
//       setLoading(false);
//     }
//   };

//   const handleRemoveItem = async (productId) => {
//     try {
//       const token = localStorage.getItem('token');
//       const config = { headers: { Authorization: `Bearer ${token}` } };
//       await axios.delete(`http://localhost:5000/api/cart/${productId}`, config);
//       fetchCart();
//     } catch (err) {
//       console.error('Error removing item:', err);
//       setError('Failed to remove item.');
//     }
//   };

//   const handleQuantityChange = async (productId, delta) => {
//     const item = cartItems.find((i) => i.product?._id === productId);
//     if (!item) return;

//     const newQuantity = (item.quantity || 1) + delta;
//     if (newQuantity <= 0) {
//       handleRemoveItem(productId);
//       return;
//     }

//     try {
//       const token = localStorage.getItem('token');
//       const config = {
//         headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//       };
//       const body = { productId, quantity: newQuantity };
//       await axios.put('http://localhost:5000/api/cart', body, config);
//       fetchCart();
//     } catch (err) {
//       console.error('Error updating quantity:', err);
//       setError('Failed to update quantity.');
//     }
//   };

//   const handleCheckout = () => {
//     if (cartItems.length > 0) {
//       navigate('/checkout', { state: { cart: cartItems } });
//     } else {
//       alert('Your cart is empty!');
//     }
//   };

//   const handleOrderSingleItem = (item) => {
//     if (item && item.product) {
//       navigate('/checkout', {
//         state: { product: item.product, quantity: item.quantity, isSingleItem: true },
//       });
//     }
//   };

//   const calculateTotal = () => {
//     return cartItems
//       .reduce((acc, item) => {
//         const price = item.product?.price || 0;
//         const quantity = item.quantity || 0;
//         return acc + price * quantity;
//       }, 0)
//       .toFixed(2);
//   };

//   const openModal = (imageUrl) => setModalImage(imageUrl);
//   const closeModal = () => setModalImage(null);

//   // prevent background scroll when modal is open & add ESC key handler
//   useEffect(() => {
//     document.body.style.overflow = modalImage ? 'hidden' : '';
//     const onKey = (e) => {
//       if (e.key === 'Escape') closeModal();
//     };
//     if (modalImage) window.addEventListener('keydown', onKey);
//     return () => {
//       window.removeEventListener('keydown', onKey);
//       document.body.style.overflow = '';
//     };
//   }, [modalImage]);

//   useEffect(() => {
//     fetchCart();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [navigate]);

//   if (loading)
//     return (
//       <div className="page-container">
//         <p className="page-title">Loading cart...</p>
//       </div>
//     );
//   if (error)
//     return (
//       <div className="page-container">
//         <p className="page-title" style={{ color: 'red' }}>
//           Error: {error}
//         </p>
//       </div>
//     );

//   return (
//     <div className="page-container">
//       <div className="cart-items-section">
//         <h2 className="page-title">Your Cart</h2>
//         {cartItems.length === 0 ? (
//           <p className="empty-cart-message">Your cart is empty.</p>
//         ) : (
//           cartItems.map((item, index) => {
//             const unitPrice = item.product?.price || 0;
//             const totalPrice = (unitPrice * (item.quantity || 1)).toFixed(2);
//             return (
//               <div key={item.product?._id || index} className="item-card">
//                 {item.product?.image && (
//                   <img
//                     src={item.product.image}
//                     alt={item.product.name}
//                     className="item-image"
//                     onClick={() => openModal(item.product.image)}
//                   />
//                 )}
//                 <div className="item-details">
//                   <p className="item-name">{item.product?.name || 'Unknown Product'}</p>
//                   <p className="item-price">
//                     ₹{unitPrice.toFixed(2)} × {item.quantity} = <strong>₹{totalPrice}</strong>
//                   </p>
//                   <div className="item-actions">
//                     <div className="quantity-controls">
//                       <button
//                         className="quantity-btn"
//                         onClick={() => handleQuantityChange(item.product?._id, -1)}
//                         disabled={item.quantity <= 1 || !item.product?._id}
//                       >
//                         -
//                       </button>
//                       <span className="item-quantity">{item.quantity || 1}</span>
//                       <button
//                         className="quantity-btn"
//                         onClick={() => handleQuantityChange(item.product?._id, 1)}
//                         disabled={!item.product?._id}
//                       >
//                         +
//                       </button>
//                     </div>
//                     <button
//                       className="remove-btn"
//                       onClick={() => handleRemoveItem(item.product?._id)}
//                       disabled={!item.product?._id}
//                     >
//                       Remove
//                     </button>
//                     <button
//                       className="order-single-btn"
//                       onClick={() => handleOrderSingleItem(item)}
//                       disabled={!item.product?._id}
//                     >
//                       Order Now
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {cartItems.length > 0 && (
//         <div className="cart-summary">
//           <h3 className="cart-total-heading">Subtotal ({cartItems.length} items)</h3>
//           <p className="total-amount">₹{calculateTotal()}</p>
//           <button className="proceed-btn" onClick={handleCheckout}>
//             Proceed to Checkout
//           </button>
//         </div>
//       )}

//       {/* Render full-page modal as a portal so it is appended to document.body */}
//       {modalImage &&
//         ReactDOM.createPortal(
//           <div className="cart-modal-overlay" onClick={closeModal}>
//             <div
//               className="cart-modal-content"
//               onClick={(e) => {
//                 // prevent overlay click from closing when clicking inside content
//                 e.stopPropagation();
//               }}
//             >
//               <button className="cart-modal-close-btn" onClick={closeModal}>
//                 &times;
//               </button>
//               <img src={modalImage} alt="Enlarged product" className="cart-modal-image" />
//             </div>
//           </div>,
//           document.body
//         )}
//     </div>
//   );
// };

// export default Cart;


// src/components/Cart.js
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const navigate = useNavigate();

  const fetchCart = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setCartItems([]);
        setLoading(false);
        return;
      }
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get('http://localhost:5000/api/cart', config);
      setCartItems(data.items || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError('Failed to fetch cart. Please try again.');
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`http://localhost:5000/api/cart/${productId}`, config);
      fetchCart();
    } catch (err) {
      console.error('Error removing item:', err);
      setError('Failed to remove item.');
    }
  };

  const handleQuantityChange = async (productId, delta) => {
    const item = cartItems.find((i) => i.product?._id === productId);
    if (!item) return;

    const newQuantity = (item.quantity || 1) + delta;
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      };
      const body = { productId, quantity: newQuantity };
      await axios.put('http://localhost:5000/api/cart', body, config);
      fetchCart();
    } catch (err) {
      console.error('Error updating quantity:', err);
      setError('Failed to update quantity.');
    }
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate('/checkout', { state: { cart: cartItems } });
    } else {
      alert('Your cart is empty!');
    }
  };

  const handleOrderSingleItem = (item) => {
    if (item && item.product) {
      navigate('/checkout', {
        state: { product: item.product, quantity: item.quantity, isSingleItem: true },
      });
    }
  };

  const calculateTotal = () => {
    return cartItems
      .reduce((acc, item) => {
        const price = item.product?.price || 0;
        const quantity = item.quantity || 0;
        return acc + price * quantity;
      }, 0)
      .toFixed(2);
  };

  const openModal = (imageUrl) => setModalImage(imageUrl);
  const closeModal = () => setModalImage(null);

  useEffect(() => {
    document.body.style.overflow = modalImage ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    if (modalImage) window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [modalImage]);

  useEffect(() => {
    fetchCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  if (loading)
    return (
      <div className="page-container">
        <p className="page-title">Loading cart...</p>
      </div>
    );
  if (error)
    return (
      <div className="page-container">
        <p className="page-title" style={{ color: 'red' }}>
          Error: {error}
        </p>
      </div>
    );

  return (
    // FIX: Removed the page-container wrapper here
    <>
      <div className="page-container">
        <div className="cart-items-section">
          <h2 className="page-title">Your Cart</h2>
          {cartItems.length === 0 ? (
            <p className="empty-cart-message">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => {
              const unitPrice = item.product?.price || 0;
              const totalPrice = (unitPrice * (item.quantity || 1)).toFixed(2);
              return (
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
                      ₹{unitPrice.toFixed(2)} × {item.quantity} = <strong>₹{totalPrice}</strong>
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
                        className="order-single-btn"
                        onClick={() => handleOrderSingleItem(item)}
                        disabled={!item.product?._id}
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-summary">
            <h3 className="cart-total-heading">Subtotal ({cartItems.length} items)</h3>
            <p className="total-amount">₹{calculateTotal()}</p>
            <button className="proceed-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      {modalImage &&
        ReactDOM.createPortal(
          <div className="cart-modal-overlay" onClick={closeModal}>
            <div
              className="cart-modal-content"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <button className="cart-modal-close-btn" onClick={closeModal}>
                &times;
              </button>
              <img src={modalImage} alt="Enlarged product" className="cart-modal-image" />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Cart;
