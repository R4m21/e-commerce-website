import React, { useMemo } from 'react';

export const Cart = ({ cart, onRemoveFromCart }) => {
  const cartTotal = useMemo(() => {
    return cart
      .reduce((sum, item) => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        return sum + discountedPrice * item.quantity;
      }, 0)
      .toFixed(2);
  }, [cart]);

  if (cart.length === 0) return null;

  return (
    <div style={{ padding: '20px', backgroundColor: '#fff3cd', borderRadius: '8px' }}>
      <h3>Shopping Cart ({cart.length} items) - Total: ${cartTotal}</h3>
      {cart.map((item) => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        return (
          <div
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px',
              paddingBottom: '10px',
              borderBottom: '1px solid #ddd',
            }}
          >
            <div>
              <strong>{item.name}</strong> x {item.quantity} @ ${discountedPrice.toFixed(2)} each
            </div>
            <button
              onClick={() => onRemoveFromCart(item.id)}
              style={{
                padding: '5px 10px',
                backgroundColor: '#dc3545',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
};