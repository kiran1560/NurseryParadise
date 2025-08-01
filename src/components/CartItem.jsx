import React from 'react';
import { useDispatch } from 'react-redux';
import { increment, decrement, deleteItem } from '../redux/cartSlice';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    margin: '1rem 0',
    backgroundColor: '#f1f8e9',
    fontFamily: 'Arial, sans-serif',
  };

  const infoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  };

  const imgStyle = {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '6px',
  };

  const controlsStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  };

  const buttonStyle = {
    padding: '0.4rem 0.8rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <div style={infoStyle}>
        <img src={item.image} alt={item.name} style={imgStyle} />
        <div>
          <h4>{item.name}</h4>
          <p>${item.price.toFixed(2)} each</p>
          <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
        </div>
      </div>

      <div style={controlsStyle}>
        <button
          style={{ ...buttonStyle, backgroundColor: '#66bb6a' }}
          onClick={() => dispatch(increment(item.id))}
        >
          +
        </button>
        <span>{item.quantity}</span>
        <button
          style={{ ...buttonStyle, backgroundColor: '#ffee58' }}
          onClick={() => dispatch(decrement(item.id))}
        >
          -
        </button>
        <button
          style={{ ...buttonStyle, backgroundColor: '#ef5350', color: 'white' }}
          onClick={() => dispatch(deleteItem(item.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
