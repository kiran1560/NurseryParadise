import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const styles = {
    container: {
      backgroundImage: 'url(/images/landing-bg.jpg)', // Put your image in public/images
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '100vh',
      color: 'white',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '0 20px',
    },
    heading: {
      fontSize: '4rem',
      fontWeight: 'bold',
      marginBottom: '20px',
      textShadow: '2px 2px 8px rgba(92, 255, 5, 0.7)',
      color: 'green'
    },
    paragraph: {
      fontSize: '1.5rem',
      maxWidth: '600px',
      textShadow: '1px 1px 6px rgba(0,0,0,0.6)',
      color: 'black'
    },
    button: {
      marginTop: '30px',
      padding: '12px 24px',
      fontSize: '1.2rem',
      backgroundColor: '#4CAF50',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      borderRadius: '5px',
      boxShadow: '2px 2px 8px rgba(0,0,0,0.4)',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Paradise Nursery</h1>
      <p style={styles.paragraph}>
        Discover our hand-picked selection of aromatic and medicinal houseplants. Add a bit of green paradise to your home!
      </p>
      <Link to="/products">
        <button style={styles.button}>Get Started</button>
      </Link>
    </div>
  );
}
