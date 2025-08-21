


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/navbar.css';

const Navbar = () => {
    const [search, setSearch] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) navigate(`/category/${search.trim()}`);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">Velavaa Medical</Link>

            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search products or categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div className="nav-links">
                <Link to="/cart">Cart</Link>
                {token ? (
                    <>
                        <Link to="/orders">Orders</Link>
                        <button onClick={handleLogout}>Logout</button>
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