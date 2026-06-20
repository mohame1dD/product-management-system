import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CategoryBar from './CategoryBar';
import './Styles/ProductList.css';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('electronics');
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/category/${category}`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(console.error);
  }, [category]);

  const handleAddProductClick = () => {
    navigate(`/add-product/${category}`);
  };

  return (
  <div>
    {/* Category bar (contains the Add Category button) */}
    <CategoryBar selectedCategory={category} onSelect={setCategory} />

    {/* Add Product button below the category bar */}
    <div style={{
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      padding: '0.5rem 2rem 0 2rem',
      marginTop: '-10px',
      backgroundColor: '#f8f9fa'
    }}>
      <button onClick={handleAddProductClick} className="add-product-button">
        + Add Product
      </button>
    </div>

    {/* Product Grid */}
    <div
      style={{
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '2rem',
        justifyItems: 'center'
      }}
    >
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img
            src={`http://localhost:5000/images/${product.image}`}
            alt={product.name}
            style={{ width: '100%', height: 'auto', borderRadius: '4px' }}
          />
          <h3 style={{ marginTop: '0.5rem' }}>
            <Link to={`/product/${category}/${product.id}`} className="product-link">
              {product.name}
            </Link>
          </h3>
        </div>
      ))}
    </div>

    {/* Footer Navigation */}
    <footer className="footer">
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
      </div>
      <p className="footer-copy">&copy; 2025 MohammadShop. All rights reserved.</p>
    </footer>
  </div>
);
;
}









