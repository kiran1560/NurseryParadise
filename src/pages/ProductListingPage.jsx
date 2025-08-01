import React from 'react';
import plants from '../data/plants';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function ProductListingPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const isInCart = (id) => cartItems.some(item => item.id === id);

  const styles = {
    container: {
      padding: '30px',
      fontFamily: 'Arial',
    },
    section: {
      marginBottom: '40px',
    },
    heading: {
      fontSize: '2rem',
      borderBottom: '2px solid #ccc',
      paddingBottom: '10px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginTop: '20px',
    },
    card: {
      backgroundColor: '#f8f8f8',
      borderRadius: '10px',
      padding: '15px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      textAlign: 'center',
    },
    image: {
      width: '100%',
      height: '150px',
      objectFit: 'cover',
      borderRadius: '8px',
    },
    name: {
      fontSize: '1.2rem',
      margin: '10px 0',
    },
    description: {
      fontSize: '0.9rem',
      color: '#555',
    },
    price: {
      fontWeight: 'bold',
      margin: '10px 0',
    },
    button: {
      backgroundColor: '#4CAF50',
      color: 'white',
      border: 'none',
      padding: '10px 16px',
      borderRadius: '5px',
      cursor: 'pointer',
    },
  };

  const categories = ['aromatic', 'medicinal', 'decorative'];

  return (
    <div style={styles.container}>
      {categories.map(category => (
        <div key={category} style={styles.section}>
          <h2 style={styles.heading}>{category[0].toUpperCase() + category.slice(1)} Plants</h2>
          <div style={styles.grid}>
            {plants.filter(p => p.category === category).map(p => (
              <div key={p.id} style={styles.card}>
                <img src={p.image} alt={p.name} style={styles.image} />
                <div style={styles.name}>{p.name}</div>
                <div style={styles.description}>{p.description}</div>
                <div style={styles.price}>${p.price}</div>
                <button
                  style={styles.button}
                  onClick={() => dispatch(addToCart(p))}
                  disabled={isInCart(p.id)}
                >
                  {isInCart(p.id) ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
