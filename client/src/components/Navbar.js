




// import React, { useContext, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { CartContext } from '../context/CartContext';
// import '../styles/navbar.css';

// const Navbar = () => {
//     const [search, setSearch] = useState('');
//     const navigate = useNavigate();
//     const token = localStorage.getItem('token');
//     const { cartItems } = useContext(CartContext);

//     const handleSearch = (e) => {
//         e.preventDefault();
//         if (search.trim()) navigate(`/search?query=${encodeURIComponent(search.trim())}`);
//     };

//     const handleLogout = () => {
//         localStorage.removeItem('token');
//         window.location.reload();
//     };

//     // Count total quantity of items in cart
//     const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

//     return (
//         <nav className="navbar">
//             <Link to="/" className="logo">Velavaa Medical</Link>

//             <form onSubmit={handleSearch} className="search-form">
//                 <input
//                     type="text"
//                     placeholder="Search products or categories..."
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                 />
//                 <button type="submit">Search</button>
//             </form>

//             <div className="nav-links">
//                 {/* Cart link with badge */}
//                 <Link to="/cart" className="nav-icon-link cart-link">
//                     <div className="cart-icon-wrapper">
//                         <svg xmlns="http://www.w3.org/2000/svg"
//                             width="26" height="26"
//                             viewBox="0 0 24 24"
//                             fill="none" stroke="currentColor"
//                             strokeWidth="2" strokeLinecap="round"
//                             strokeLinejoin="round"
//                             className="feather feather-shopping-cart">
//                             <circle cx="9" cy="21" r="1"></circle>
//                             <circle cx="20" cy="21" r="1"></circle>
//                             <path d="M1 1h4l2.68 13.39a2 2 0 0 
//                                     0 2 1.61h9.72a2 2 0 0 0 
//                                     2-1.61L23 6H6"></path>
//                         </svg>
//                         {cartCount > 0 && (
//                             <span key={cartCount} className="cart-badge">
//                                 {cartCount}
//                             </span>
//                         )}
//                     </div>
//                     <span className="cart-text">Cart</span>
//                 </Link>

//                 {token ? (
//                     <>
//                         <Link to="/orders">Orders</Link>
//                         <button onClick={handleLogout}>Logout</button>
//                     </>
//                 ) : (
//                     <>
//                         <Link to="/login">Login</Link>
//                         <Link to="/signup">Signup</Link>
//                     </>
//                 )}
//             </div>
//         </nav>
//     );
// };

// export default Navbar;



// import React, { useContext, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { CartContext } from '../context/CartContext';
// import '../styles/navbar.css';

// const Navbar = () => {
//   const [search, setSearch] = useState('');
//   const navigate = useNavigate();
//   const token = localStorage.getItem('token');
//   const { cartItems } = useContext(CartContext);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (search.trim()) navigate(`/search?query=${encodeURIComponent(search.trim())}`);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     window.location.reload();
//   };

//   // Count total quantity of items in cart
//   const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <nav className="navbar">
//       {/* Logo */}
//       <Link to="/" className="logo">Velavaa Medical</Link>

//       {/* Search Bar */}
//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="Search medicines, categories..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <button type="submit">Search</button>
//       </form>

//       {/* Links */}
//       <div className="nav-links">
        

//         {/* Cart link with badge */}
//         <Link to="/cart" className="nav-icon-link cart-link">
//           <div className="cart-icon-wrapper">
//             <svg xmlns="http://www.w3.org/2000/svg"
//               width="26" height="26"
//               viewBox="0 0 24 24"
//               fill="none" stroke="currentColor"
//               strokeWidth="2" strokeLinecap="round"
//               strokeLinejoin="round"
//               className="feather feather-shopping-cart">
//               <circle cx="9" cy="21" r="1"></circle>
//               <circle cx="20" cy="21" r="1"></circle>
//               <path d="M1 1h4l2.68 13.39a2 2 0 0 
//                         0 2 1.61h9.72a2 2 0 0 0 
//                         2-1.61L23 6H6"></path>
//             </svg>
//             {cartCount > 0 && (
//               <span key={cartCount} className="cart-badge">
//                 {cartCount}
//               </span>
//             )}
//           </div>
//           <span className="cart-text">Cart</span>
//         </Link>

//         {token ? (
//           <>
//             <Link to="/orders">Orders</Link>
//             <button className="logout-btn" onClick={handleLogout}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/signup">Signup</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




// import React, { useContext, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { CartContext } from '../context/CartContext';
// import '../styles/navbar.css';
// // Import categories from HomePage.js or a separate config file
// // Assuming you move this array to a separate file like '../utils/categories.js'
// import { categories as allCategories } from './HomePage'; // Adjust path if needed

// // If you can't import from HomePage directly, define them here or a separate file
// const categories = [
//   { name: 'Skin Care', path: '/category/Skin%20Care' },
//   { name: 'Cough & Cold', path: '/category/Cough%20&%20Cold' },
//   { name: 'Baby Care', path: '/category/Baby%20Care' },
//   { name: 'Pain Relief', path: '/category/Pain%20Relief' },
//   { name: 'Heart Care', path: '/category/Heart%20Care' },
//   { name: 'Diabetes', path: '/category/Diabetes' },
//   { name: 'Eye Care', path: '/category/Eye%20Care' },
// ];

// const Navbar = () => {
//   const [search, setSearch] = useState('');
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for dropdown
//   const navigate = useNavigate();
//   const token = localStorage.getItem('token');
//   const { cartItems } = useContext(CartContext);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (search.trim()) navigate(`/search?query=${encodeURIComponent(search.trim())}`);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     window.location.reload();
//   };

//   const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <nav className="navbar">
//       {/* Logo */}
//       <Link to="/" className="logo">Velavaa Medical</Link>

//       {/* Search Bar */}
//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="Search medicines, categories..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <button type="submit">Search</button>
//       </form>

//       {/* Links */}
//       <div className="nav-links">
        
//         {/* Products Dropdown */}
//         <div 
//           className="nav-dropdown-container"
//           onMouseEnter={() => setIsDropdownOpen(true)}
//           onMouseLeave={() => setIsDropdownOpen(false)}
//         >
//           <Link to="#" className="nav-link-products">Products</Link>
          
//           {isDropdownOpen && (
//             <div className="dropdown-menu">
//               {categories.map((cat) => (
//                 <Link 
//                   key={cat.name} 
//                   to={`/category/${encodeURIComponent(cat.name)}`} 
//                   className="dropdown-item"
//                   onClick={() => setIsDropdownOpen(false)} // Close on click
//                 >
//                   {cat.name}
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Cart link with badge */}
//         <Link to="/cart" className="nav-icon-link cart-link">
//           <div className="cart-icon-wrapper">
//             <svg xmlns="http://www.w3.org/2000/svg"
//               width="26" height="26"
//               viewBox="0 0 24 24"
//               fill="none" stroke="currentColor"
//               strokeWidth="2" strokeLinecap="round"
//               strokeLinejoin="round"
//               className="feather feather-shopping-cart">
//               <circle cx="9" cy="21" r="1"></circle>
//               <circle cx="20" cy="21" r="1"></circle>
//               <path d="M1 1h4l2.68 13.39a2 2 0 0 
//                   0 2 1.61h9.72a2 2 0 0 0 
//                   2-1.61L23 6H6"></path>
//             </svg>
//             {cartCount > 0 && (
//               <span key={cartCount} className="cart-badge">
//                 {cartCount}
//               </span>
//             )}
//           </div>
//           <span className="cart-text">Cart</span>
//         </Link>

//         {token ? (
//           <>
//             <Link to="/orders">Orders</Link>
//             <button className="logout-btn" onClick={handleLogout}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/signup">Signup</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import '../styles/navbar.css';
import { categories as allCategories } from '../components/HomePage'; 

const Navbar = () => {
  const [search, setSearch] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for dropdown
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const { cartItems } = useContext(CartContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?query=${encodeURIComponent(search.trim())}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="logo">Velavaa Medical</Link>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search medicines, categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Links */}
      <div className="nav-links">
        
        {/* Products Dropdown */}
        <div 
          className="nav-dropdown-container"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          <Link to="#" className="nav-link-products">Products</Link>
          
          {isDropdownOpen && (
            <div className="dropdown-menu">
              {/* 3. Use the imported 'allCategories' list */}
              {allCategories.map((cat) => (
                <Link 
                  key={cat.name} 
                  // Use the category name to generate the path
                  to={`/category/${encodeURIComponent(cat.name)}`} 
                  className="dropdown-item"
                  onClick={() => setIsDropdownOpen(false)} // Close on click
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Cart link with badge */}
        <Link to="/cart" className="nav-icon-link cart-link">
          <div className="cart-icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg"
              width="26" height="26"
              viewBox="0 0 24 24"
              fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-shopping-cart">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 
                  0 2 1.61h9.72a2 2 0 0 0 
                  2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && (
              <span key={cartCount} className="cart-badge">
                {cartCount}
              </span>
            )}
          </div>
          <span className="cart-text">Cart</span>
        </Link>

        {token ? (
          <>
            <Link to="/orders">Orders</Link>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;