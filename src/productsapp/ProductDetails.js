import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetails() {
  const { category, id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${category}/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(console.error);
  }, [category, id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ 
      padding: '2rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      textAlign: 'center' 
    }}>
      <img
        src={`http://localhost:5000/images/${product.image}`}
        alt={product.name}
        style={{ width: '300px', height: 'auto', marginBottom: '1rem' }}
      />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><strong>Price: </strong>${product.price}</p>
      <p><strong>Quantity: </strong>{product.quantity}</p>
    </div>
  );
}

