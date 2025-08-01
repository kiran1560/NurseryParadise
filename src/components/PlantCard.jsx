import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const inCart = cartItems.some(item => item.id === plant.id);

  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    width: '220px',
    padding: '1rem',
    margin: '1rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
    backgroundColor: '#f9fbe7',
    fontFamily: 'Arial, sans-serif',
  };

  const imgStyle = {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '6px',
    marginBottom: '0.5rem',
  };

  const buttonStyle = {
    backgroundColor: inCart ? '#aaa' : '#388e3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: inCart ? 'not-allowed' : 'pointer',
    marginTop: '0.5rem',
  };

  return (
    <div style={cardStyle}>
      <img src={plant.image} alt={plant.name} style={imgStyle} />
      <h3>{plant.name}</h3>
      <p style={{ fontSize: '0.9rem', color: '#555' }}>{plant.description}</p>
      <p style={{ fontWeight: 'bold' }}>${plant.price}</p>
      <button
        onClick={() => dispatch(addToCart(plant))}
        style={buttonStyle}
        disabled={inCart}
      >
        {inCart ? 'Added to Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}
