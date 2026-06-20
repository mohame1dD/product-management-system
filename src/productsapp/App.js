import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import ProductList from './ProductList';
import ProductDetails from './ProductDetails';
import Login from './Login';
import Signup from './Signup';
import AddCategory from './AddCategory';
import AddProduct from './AddProduct';

import './Styles/App.css';

export default function App() {
  const [user, setUser] = useState(null);

  // Check if user is already logged in on mount
  useEffect(() => {
    fetch('http://localhost:5000/api/check-auth', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (data.loggedIn) {
          setUser(data.user);
        }
      });
  }, []);

  // Logout function
  const handleLogout = () => {
    fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      credentials: 'include',
    }).then(() => {
      setUser(null);
    });
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<ProductList />} />

        {/* Product details by category and ID */}
        <Route path="/product/:category/:id" element={<ProductDetails />} />

        {/* Login */}
        <Route
          path="/login"
          element={user ? <ProductList /> : <Login setUser={setUser} />}
        />

        {/* Signup */}
        <Route
          path="/signup"
          element={user ? <ProductList /> : <Signup />}
        />

        {/* Add new category */}
        <Route path="/add-category" element={<AddCategory />} />

        {/* Add new product to category */}
        <Route path="/add-product/:category" element={<AddProduct />} />
      </Routes>
    </Router>
  );
}





