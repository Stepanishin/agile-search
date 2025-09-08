import React from 'react';

/**
 * Search input field component
 */
const SearchInput = ({ 
  query, 
  onChange, 
  onSearch, 
  loading, 
  hasIndex 
}) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  if (!hasIndex) return null;

  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask anything about the indexed content..."
          style={{
            flex: 1,
            padding: '12px',
            border: '2px solid #ddd',
            borderRadius: '5px',
            fontSize: '16px'
          }}
        />
        <button
          onClick={onSearch}
          disabled={loading || !query.trim()}
          style={{
            backgroundColor: loading ? '#6c757d' : '#28a745',
            color: 'white',
            border: 'none',
            padding: '12px 20px',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px'
          }}
        >
          {loading ? '⏳' : '🔍'}
        </button>
      </div>
      
      <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
        Try searching: "artificial intelligence", "browser AI", "privacy", "machine learning", "contact"
      </div>
    </div>
  );
};

export default SearchInput;