import React from 'react';

export const ProductCard = ({ product, onAddToCart }) => {
  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div
      style={{
        border: '1px solid #ddd',
        padding: '15px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        backgroundColor: product.inStock ? '#fff' : '#f0f0f0',
        opacity: product.inStock ? 1 : 0.6,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
        <h4 style={{ margin: 0, flex: 1 }}>{product.name}</h4>
        {product.discount > 0 && (
          <span
            style={{
              backgroundColor: '#ff6b6b',
              color: '#fff',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
              marginLeft: '5px',
            }}
          >
            -{product.discount}%
          </span>
        )}
      </div>

      <p style={{ margin: '5px 0', fontSize: '12px' }}>{product.category}</p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
        {product.discount > 0 ? (
          <>
            <span style={{ textDecoration: 'line-through', color: '#999' }}>${product.price}</span>
            <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#28a745' }}>
              ${discountedPrice.toFixed(2)}
            </span>
          </>
        ) : (
          <span style={{ fontWeight: 'bold', fontSize: '18px' }}>${product.price}</span>
        )}
      </div>

      <p style={{ margin: '5px 0', fontSize: '12px' }}>
        ⭐ {product.rating} ({product.reviews} reviews)
      </p>
      <p
        style={{
          margin: '5px 0',
          fontSize: '12px',
          color: product.inStock ? '#28a745' : '#dc3545',
        }}
      >
        {product.inStock ? `In Stock (${product.inventory} left)` : 'Out of Stock'}
      </p>

      <div style={{ marginTop: '10px', marginBottom: '10px' }}>
        {product.tags.map((tag) => (
          <span
            key={tag}
            style={{
              display: 'inline-block',
              backgroundColor: '#e9ecef',
              padding: '3px 6px',
              borderRadius: '3px',
              fontSize: '11px',
              marginRight: '4px',
              marginBottom: '4px',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        onClick={() => onAddToCart(product)}
        disabled={!product.inStock}
        style={{
          marginTop: 'auto',
          padding: '10px',
          backgroundColor: product.inStock ? '#007bff' : '#999',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: product.inStock ? 'pointer' : 'not-allowed',
          fontWeight: 'bold',
        }}
      >
        {product.inStock ? 'Add to Cart' : 'Unavailable'}
      </button>
    </div>
  );
};
