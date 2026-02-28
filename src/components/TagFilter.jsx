import React from 'react';

export const TagFilter = ({ allTags, selectedTags, onToggleTag }) => {
  return (
    <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
      <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '10px' }}>Tags (AND logic)</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onToggleTag(tag)}
            style={{
              padding: '8px 12px',
              border: selectedTags.includes(tag) ? '2px solid #007bff' : '1px solid #ddd',
              backgroundColor: selectedTags.includes(tag) ? '#007bff' : '#fff',
              color: selectedTags.includes(tag) ? '#fff' : '#000',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};