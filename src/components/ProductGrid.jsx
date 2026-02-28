import React from 'react';
import { ProductCard } from './ProductCard';

export const ProductGrid = ({ items, onAddToCart }) => {
  if (items.length === 0) {
    return (
      <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#666' }}>
        <p style={{ fontSize: '18px' }}>No products found matching your filters</p>
      </div>
    );
  }

  return (
    <>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </>
  );
};
