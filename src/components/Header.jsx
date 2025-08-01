import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const totalItems = useSelector(state => state.cart.totalQuantity);

  const headerStyle = {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif',
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '1.5rem',
    fontSize: '1.1rem',
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  const cartStyle = {
    backgroundColor: '#66bb6a',
    borderRadius: '20px',
    padding: '0.4rem 0.8rem',
  };

  return (
    <header style={headerStyle}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Paradise Nursery</div>
      <nav style={navLinksStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/products" style={linkStyle}>Shop</Link>
        <Link to="/cart" style={{ ...linkStyle, ...cartStyle }}>
          🛒 {totalItems}
        </Link>
      </nav>
    </header>
  );
}
