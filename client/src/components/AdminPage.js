// // src/components/AdminPage.js
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import StockMaintenance from './StockMaintenance';
// import AdminPrescriptions from './AdminPrescriptions';
// import '../styles/admin.css';

// const AdminPage = () => {
//     const [activeFilter, setActiveFilter] = useState('all'); 
//     const navigate = useNavigate();

//     useEffect(() => {
//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('You must be logged in to access the admin dashboard.');
//             navigate('/login');
//         }
//     }, [navigate]);

//     return (
//         <div className="admin-container">
//             <h1 className="admin-title">Admin Dashboard</h1>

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
//                 <button 
//                     className={`nav-button ${activeFilter === 'prescriptions' ? 'active' : ''}`}
//                     onClick={() => setActiveFilter('prescriptions')}
//                 >
//                     Prescriptions
//                 </button>
//             </div>

//             <hr />

//             {activeFilter === 'prescriptions' ? (
//                 <AdminPrescriptions />
//             ) : (
//                 <StockMaintenance activeFilter={activeFilter} />
//             )}
//         </div>
//     );
// };

// export default AdminPage;








// // src/components/AdminPage.js
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import StockMaintenance from './StockMaintenance';
// import '../styles/admin.css';

// const AdminPage = () => {
//     const [activeFilter, setActiveFilter] = useState('all'); 
//     const navigate = useNavigate();

//     useEffect(() => {
//         const token = localStorage.getItem('token');
//         if (!token) {
//             alert('You must be logged in to access the admin dashboard.');
//             navigate('/login');
//         }
//     }, [navigate]);

//     return (
//         <div className="admin-container">
//             <h1 className="admin-title">Admin Dashboard</h1>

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

//             <StockMaintenance activeFilter={activeFilter} />
//         </div>
//     );
// };

// src/components/AdminPage.js

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StockMaintenance from "./StockMaintenance";
import AdminPrescriptions from "./AdminPrescriptions";
import "../styles/admin.css";

const AdminPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to access the admin dashboard.");
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="admin-container">
      {/* Dashboard Title */}
      <h1 className="admin-title">Admin Dashboard</h1>
      <div className="title-underline"></div>

      {/* Navigation Tabs */}
      <div className="admin-navigation">
        <button
          className={`nav-pill ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All Products
        </button>
        <button
          className={`nav-pill ${activeFilter === "lowStock" ? "active" : ""}`}
          onClick={() => setActiveFilter("lowStock")}
        >
          Low Stock
        </button>
        <button
          className={`nav-pill ${
            activeFilter === "expiringSoon" ? "active" : ""
          }`}
          onClick={() => setActiveFilter("expiringSoon")}
        >
          Expiring Soon
        </button>
        <button
          className={`nav-pill ${
            activeFilter === "prescriptions" ? "active" : ""
          }`}
          onClick={() => setActiveFilter("prescriptions")}
        >
          Prescriptions
        </button>
      </div>

      {/* Content Section */}
      <div className="admin-content">
        {activeFilter === "prescriptions" ? (
          <AdminPrescriptions />
        ) : (
          <StockMaintenance activeFilter={activeFilter} />
        )}
      </div>
    </div>
  );
};

export default AdminPage;
