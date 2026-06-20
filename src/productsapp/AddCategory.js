import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Styles/AddCategory.css';

export default function AddCategory() {
  const [categoryName, setCategoryName] = useState('');
  const [msg, setMsg] = useState('');
  const [created, setCreated] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setCreated(false);

    if (!categoryName.trim()) {
      setMsg('Category name is required.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/add-category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categoryName }),
      });

      const data = await res.json();

      if (res.ok) {
        setMsg('Category added successfully!');
        setCreated(true);
      } else {
        setMsg(data.message || 'Failed to add category.');
      }
    } catch (error) {
      setMsg('Server error. Try again.');
    }
  };

return (
  <div className="add-category-container">
    <div className="add-category-box">
      <h2>Add New Category</h2>
      <form className="add-category-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Category Table Name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />
        <button type="submit">Create Category</button>
      </form>

      {msg && <p style={{ color: 'white', marginTop: '1rem' }}>{msg}</p>}

      {created && (
        <Link
          to={`/add-product/${categoryName}`}
          className="add-product-link"
          style={{ display: 'block', marginTop: '1rem', color: '#007bff' }}
        >
          → Add Product to "{categoryName}"
        </Link>
      )}
    </div>
  </div>
);

}
