import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ProductList from './components/ProductList';
import Login from './components/Login';
import Signup from './components/Signup';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AdminPage from './components/AdminPage';
import Orders from './components/Orders';
import OrderSummary from './components/OrderSummary';
import AddProduct from './components/AddProduct';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryName" element={<ProductList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
               <Route path="/admin" element={<AdminPage />} />
        <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />}  />
            <Route path="/order-summary" element={<OrderSummary />} />
            <Route path="/add-product" element={<AddProduct />} />
            
      </Routes>
    </Router>
  );
}

export default App;
