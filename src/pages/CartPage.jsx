import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, deleteItem } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const { items, totalQuantity, totalPrice } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const styles = {
    container: {
      padding: '30px',
      fontFamily: 'Arial',
    },
    title: {
      fontSize: '2rem',
      marginBottom: '20px',
    },
    cartItem: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#f4f4f4',
      padding: '10px',
      borderRadius: '10px',
      marginBottom: '15px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    },
    image: {
      width: '80px',
      height: '80px',
      objectFit: 'cover',
      borderRadius: '8px',
      marginRight: '20px',
    },
    details: {
      flexGrow: 1,
    },
    name: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
    },
    controls: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    button: {
      padding: '6px 12px',
      border: 'none',
      backgroundColor: '#4CAF50',
      color: 'white',
      borderRadius: '4px',
      cursor: 'pointer',
    },
    deleteButton: {
      backgroundColor: '#e74c3c',
    },
    total: {
      fontSize: '1.2rem',
      marginTop: '20px',
    },
    actions: {
      marginTop: '20px',
      display: 'flex',
      gap: '20px',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Shopping Cart</h2>
      {items.map(item => (
        <div key={item.id} style={styles.cartItem}>
          <img src={item.image} alt={item.name} style={styles.image} />
          <div style={styles.details}>
            <div style={styles.name}>{item.name}</div>
            <div>${item.price} × {item.quantity} = ${item.price * item.quantity}</div>
          </div>
          <div style={styles.controls}>
            <button style={styles.button} onClick={() => dispatch(increment(item.id))}>+</button>
            <span>{item.quantity}</span>
            <button style={styles.button} onClick={() => dispatch(decrement(item.id))}>-</button>
            <button
              style={{ ...styles.button, ...styles.deleteButton }}
              onClick={() => dispatch(deleteItem(item.id))}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div style={styles.total}>Total Items: {totalQuantity} | Total Price: ${totalPrice.toFixed(2)}</div>

      <div style={styles.actions}>
        <Link to="/products"><button style={styles.button}>Continue Shopping</button></Link>
        <button style={styles.button} onClick={() => alert('Checkout coming soon!')}>Checkout</button>
      </div>
    </div>
  );
}
