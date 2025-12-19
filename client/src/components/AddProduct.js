// // src/components/AddProduct.js
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../styles/admin.css';
// import '../styles/add-product.css';

// const AddProduct = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         price: '',
//         stock: '',
//         category: '',
//         image: ''
//     });
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError(null);

//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('You must be logged in to add a product.');
//             navigate('/login');
//             return;
//         }

//         // 💡 The fix is here: Create a new object with parsed numbers
//         const productData = {
//             ...formData,
//             price: parseFloat(formData.price),
//             stock: parseInt(formData.stock, 10)
//         };
        
//         // Basic client-side validation for empty fields and valid numbers
//         if (!productData.name || isNaN(productData.price) || isNaN(productData.stock) || !productData.category || !productData.image) {
//             setError('Please fill out all fields with valid data.');
//             setLoading(false);
//             return;
//         }

//         try {
//             const res = await fetch('http://localhost:5000/api/admin/products', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     Authorization: `Bearer ${token}`
//                 },
//                 body: JSON.stringify(productData)
//             });

//             if (res.ok) {
//                 alert('Product added successfully!');
//                 setFormData({ name: '', price: '', stock: '', category: '', image: '' });
//                 navigate('/admin');
//             } else if (res.status === 401 || res.status === 403) {
//                 alert('Unauthorized access. Please log in as admin.');
//                 localStorage.removeItem('token');
//                 navigate('/login');
//             } else {
//                 const errorData = await res.json();
//                 setError(errorData.msg || 'Failed to add product.');
//             }
//         } catch (err) {
//             console.error('Error adding product:', err);
//             setError('An error occurred while adding the product.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="admin-container">
//             <h2 className="section-title">Add New Product</h2>
//             <form className="add-product-form" onSubmit={handleSubmit}>
//                 <div className="form-group">
//                     <label htmlFor="name">Product Name</label>
//                     <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
//                 </div>
//                 <div className="form-group">
//                     <label htmlFor="price">Price (₹)</label>
//                     <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required />
//                 </div>
//                 <div className="form-group">
//                     <label htmlFor="stock">Stock</label>
//                     <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleChange} required />
//                 </div>
//                 <div className="form-group">
//                     <label htmlFor="category">Category</label>
//                     <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} required />
//                 </div>
//                 <div className="form-group">
//                     <label htmlFor="image">Image URL</label>
//                     <input type="text" id="image" name="image" value={formData.image} onChange={handleChange} required />
//                 </div>
//                 {error && <p className="error-message">{error}</p>}
//                 <button type="submit" className="action-button add-product-button" disabled={loading}>
//                     {loading ? 'Adding...' : 'Add Product'}
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default AddProduct;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/admin.css';
import '../styles/add-product.css';

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        stock: '',
        category: '',
        image: '',
        expiryDate: '' 
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const token = localStorage.getItem('token');
        if (!token) {
            alert('You must be logged in to add a product.');
            navigate('/login');
            return;
        }

        const productData = {
            ...formData,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock, 10),
            expiryDate: formData.expiryDate ? new Date(formData.expiryDate) : null
        };
        
        // Simplified validation to check for non-empty string fields and valid numbers
        if (!productData.name || isNaN(productData.price) || isNaN(productData.stock) || !productData.category || !productData.image) {
            setError('Please fill out all fields with valid data.');
            setLoading(false);
            return;
        }

        try {
            const res = await fetch('http://localhost:5000/api/admin/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(productData)
            });

            if (res.ok) {
                alert('Product added successfully!');
                setFormData({ name: '', price: '', stock: '', category: '', image: '', expiryDate: '' });
                navigate('/admin');
            } else if (res.status === 401 || res.status === 403) {
                alert('Unauthorized access. Please log in as admin.');
                localStorage.removeItem('token');
                navigate('/login');
            } else {
                const errorData = await res.json();
                setError(errorData.msg || 'Failed to add product.');
            }
        } catch (err) {
            console.error('Error adding product:', err);
            setError('An error occurred while adding the product.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-container">
            {/* The section title is outside the form, giving it the center alignment you see */}
            <h2 className="section-title">Add New Product</h2>
            
            {/* The form container */}
            <form className="add-product-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Product Name</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        placeholder="Product Name" // <-- ADDED PLACEHOLDER
                        required 
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="price">Price (₹)</label>
                    <input 
                        type="number" 
                        id="price" 
                        name="price" 
                        value={formData.price} 
                        onChange={handleChange} 
                        placeholder="Price (₹)" // <-- ADDED PLACEHOLDER
                        required 
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="stock">Stock</label>
                    <input 
                        type="number" 
                        id="stock" 
                        name="stock" 
                        value={formData.stock} 
                        onChange={handleChange} 
                        placeholder="Stock" // <-- ADDED PLACEHOLDER
                        required 
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <input 
                        type="text" 
                        id="category" 
                        name="category" 
                        value={formData.category} 
                        onChange={handleChange} 
                        placeholder="Category" // <-- ADDED PLACEHOLDER
                        required 
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="image">Image URL</label>
                    <input 
                        type="text" 
                        id="image" 
                        name="image" 
                        value={formData.image} 
                        onChange={handleChange} 
                        placeholder="Image URL" // <-- ADDED PLACEHOLDER
                        required 
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input 
                        type="date" 
                        id="expiryDate" 
                        name="expiryDate" 
                        value={formData.expiryDate} 
                        onChange={handleChange} 
                        // Note: Browsers usually handle the placeholder for type="date"
                    />
                </div>
                {error && <p className="error-message">{error}</p>}
                
                <button 
                    type="submit" 
                    className="action-button add-product-button" 
                    disabled={loading}
                >
                    {loading ? 'Adding...' : 'Add Product'}
                </button>
            </form>
        </div>
    );
};

export default AddProduct;