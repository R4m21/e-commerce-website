import React from 'react';

export const Header = ({ cartItemsCount, cartTotal }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
      <h1>Advanced E-Commerce Store</h1>
      <div
        style={{
          backgroundColor: '#28a745',
          color: '#fff',
          padding: '10px 20px',
          borderRadius: '8px',
          fontWeight: 'bold',
        }}
      >
        🛒 Cart ({cartItemsCount}) - ${cartTotal}
      </div>
    </div>
  );
};
