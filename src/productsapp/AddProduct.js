import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './Styles/AddProduct.css';

export default function AddProduct() {
  const { category } = useParams();
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    image: ''
  });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    try {
      const res = await fetch(`http://localhost:5000/api/add-product/${category}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMsg('Product added successfully!');
        setForm({ name: '', description: '', price: '', quantity: '', image: '' });
      } else {
        setMsg(data.message || 'Failed to add product.');
      }
    } catch (err) {
      setMsg('Server error.');
    }
  };

  return (
  <div className="add-product-container">
    <div className="add-product-box">
      <h2>Add Product to "{category}"</h2>
      <form className="add-product-form" onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          required
          rows={4}
        />
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          required
        />
        <input
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          required
        />
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image filename (e.g. tv.jpg)"
          required
        />
        <button type="submit">Add Product</button>
      </form>
      {msg && <p className="add-product-message">{msg}</p>}
    </div>
  </div>
);

}
