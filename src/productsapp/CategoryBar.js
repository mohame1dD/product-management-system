import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Styles/CategoryBar.css';

export default function CategoryBar({ selectedCategory, onSelect }) {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(cat => ({
          label: formatLabel(cat),
          value: cat
        }));
        setCategories(formatted);
      })
      .catch(err => {
        console.error('Error fetching categories:', err);
        setError(true);

        // fallback to static list
        setCategories([
          { label: 'Electronics', value: 'electronics' },
          { label: 'Books', value: 'books_products' },
          { label: 'Clothes', value: 'clothes_products' },
          { label: 'Cleaning Tools', value: 'cleaning_tools_products' },
          { label: 'Accessories', value: 'electronics_accessories' },
          { label: 'Kitchenware', value: 'kitchenware_products' }
        ]);
      });
  }, []);

  const formatLabel = (tableName) => {
    return tableName
      .replace(/_/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  };

  return (
    <div className="category-bar">
      <div className="category-buttons">
        {categories.map(cat => (
          <button
            key={cat.value}
            className={`category-button ${selectedCategory === cat.value ? 'active' : ''}`}
            onClick={() => onSelect(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <Link to="/add-category" className="add-category-link">+ Add Category</Link>
      {error && <p style={{ color: 'red' }}>Failed to load categories</p>}
    </div>
  );
}





















/*import React from 'react';
import { Link } from 'react-router-dom';
import './Styles/CategoryBar.css';

export default function CategoryBar({ selectedCategory, onSelect }) {
  const categories = [
    { label: 'Electronics', value: 'electronics' },
    { label: 'Books', value: 'books_products' },
    { label: 'Clothes', value: 'clothes_products' },
    { label: 'Cleaning Tools', value: 'cleaning_tools_products' },
    { label: 'Accessories', value: 'electronics_accessories' },
    { label: 'Kitchenware', value: 'kitchenware_products' },
  ];

  return (
    <div className="category-bar">
      <div className="category-buttons">
        {categories.map(cat => (
          <button
            key={cat.value}
            className={`category-button ${selectedCategory === cat.value ? 'active' : ''}`}
            onClick={() => onSelect(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <Link to="/add-category" className="add-category-link">+ Add Category</Link>
    </div>
  );
}*/


