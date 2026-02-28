import React from 'react';

export const FilterSidebar = ({
  filterState,
  dispatch,
  categories,
  onClearFilters,
}) => {
  return (
    <div style={{ padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px', height: 'fit-content' }}>
      <h2 style={{ marginTop: 0 }}>Filters</h2>

      {/* Search */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Search</label>
        <input
          type="text"
          placeholder="Search products..."
          value={filterState.searchTerm}
          onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
          style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      {/* Category */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Category</label>
        <select
          value={filterState.selectedCategory}
          onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value })}
          style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>
          Price Range: ${filterState.priceRange.min} - ${filterState.priceRange.max}
        </label>
        <input
          type="range"
          min="0"
          max="1000"
          value={filterState.priceRange.min}
          onChange={(e) =>
            dispatch({
              type: 'SET_PRICE_RANGE',
              payload: { ...filterState.priceRange, min: parseInt(e.target.value) },
            })
          }
          style={{ width: '100%', marginBottom: '5px' }}
        />
        <input
          type="range"
          min="0"
          max="1000"
          value={filterState.priceRange.max}
          onChange={(e) =>
            dispatch({
              type: 'SET_PRICE_RANGE',
              payload: { ...filterState.priceRange, max: parseInt(e.target.value) },
            })
          }
          style={{ width: '100%' }}
        />
      </div>

      {/* Rating */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>
          Min Rating: {filterState.minRating}
        </label>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={filterState.minRating}
          onChange={(e) =>
            dispatch({ type: 'SET_MIN_RATING', payload: parseFloat(e.target.value) })
          }
          style={{ width: '100%' }}
        />
      </div>

      {/* Minimum Reviews */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>
          Min Reviews: {filterState.minReviews}
        </label>
        <input
          type="range"
          min="0"
          max="650"
          step="50"
          value={filterState.minReviews}
          onChange={(e) =>
            dispatch({ type: 'SET_MIN_REVIEWS', payload: parseInt(e.target.value) })
          }
          style={{ width: '100%' }}
        />
      </div>

      {/* Sort */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Sort By</label>
        <select
          value={filterState.sortBy}
          onChange={(e) => dispatch({ type: 'SET_SORT', payload: e.target.value })}
          style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
        >
          <option value="name">Name (A-Z)</option>
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
          <option value="rating">Rating (Highest)</option>
          <option value="reviews">Most Reviewed</option>
          <option value="discount">Best Discount</option>
        </select>
      </div>

      {/* Checkboxes */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={filterState.showOutOfStock}
            onChange={() => dispatch({ type: 'TOGGLE_OUT_OF_STOCK' })}
          />
          Show Out of Stock
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            checked={filterState.onlyDiscounted}
            onChange={() => dispatch({ type: 'TOGGLE_DISCOUNTED' })}
          />
          Only Discounted
        </label>
      </div>

      {/* Clear Filters */}
      <button
        onClick={onClearFilters}
        style={{
          padding: '10px',
          backgroundColor: '#dc3545',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          width: '100%',
          fontWeight: 'bold',
        }}
      >
        Clear All Filters
      </button>
    </div>
  );
};