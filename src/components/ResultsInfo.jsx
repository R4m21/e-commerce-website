import React from 'react';

export const ResultsInfo = ({
  totalItems,
  currentPage,
  totalPages,
  selectedTagsCount,
}) => {
  return (
    <div
      style={{
        marginBottom: '15px',
        padding: '10px',
        backgroundColor: '#e7f3ff',
        borderRadius: '8px',
      }}
    >
      <strong>
        Results: {totalItems} products found | Page {currentPage} of{' '}
        {totalPages}
        {selectedTagsCount > 0 && ` | ${selectedTagsCount} tag(s) selected`}
      </strong>
    </div>
  );
};
