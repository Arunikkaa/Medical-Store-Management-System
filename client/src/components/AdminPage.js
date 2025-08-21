

// // src/components/AdminPage.js
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import StockMaintenance from './StockMaintenance';
// import '../styles/admin.css';

// const AdminPage = () => {
//     const [activeFilter, setActiveFilter] = useState('all'); // State to manage the active filter ('all', 'lowStock', 'expiringSoon')
//     const navigate = useNavigate();

//     // Check for token on component load
//     useEffect(() => {
//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('You must be logged in to access the admin dashboard.');
//             navigate('/login');
//         }
//     }, [navigate]);

//     return (
//         <div className="admin-container">
//             <h1 className="admin-title">Stock Maintenance</h1>

//             {/* Navigation Buttons for different views */}
//             <div className="admin-navigation">
//                 <button 
//                     className={`nav-button ${activeFilter === 'all' ? 'active' : ''}`}
//                     onClick={() => setActiveFilter('all')}
//                 >
//                     All Products
//                 </button>
//                 <button 
//                     className={`nav-button ${activeFilter === 'lowStock' ? 'active' : ''}`}
//                     onClick={() => setActiveFilter('lowStock')}
//                 >
//                     Low Stock
//                 </button>
//                 <button 
//                     className={`nav-button ${activeFilter === 'expiringSoon' ? 'active' : ''}`}
//                     onClick={() => setActiveFilter('expiringSoon')}
//                 >
//                     Expiring Soon
//                 </button>
//             </div>

//             <hr />

//             {/* Render the StockMaintenance component with the active filter as a prop */}
//             <StockMaintenance activeFilter={activeFilter} />
//         </div>
//     );
// };

// export default AdminPage;








// src/components/AdminPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StockMaintenance from './StockMaintenance';
import '../styles/admin.css';

const AdminPage = () => {
    const [activeFilter, setActiveFilter] = useState('all'); 
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('You must be logged in to access the admin dashboard.');
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div className="admin-container">
            <h1 className="admin-title">Admin Dashboard</h1>

            <div className="admin-navigation">
                <button 
                    className={`nav-button ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('all')}
                >
                    All Products
                </button>
                <button 
                    className={`nav-button ${activeFilter === 'lowStock' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('lowStock')}
                >
                    Low Stock
                </button>
                <button 
                    className={`nav-button ${activeFilter === 'expiringSoon' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('expiringSoon')}
                >
                    Expiring Soon
                </button>
            </div>

            <hr />

            <StockMaintenance activeFilter={activeFilter} />
        </div>
    );
};

export default AdminPage;