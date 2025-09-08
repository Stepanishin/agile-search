import React from 'react';
import { highlightQuery } from '../utils';

/**
 * Component for displaying search results
 */
const SearchResults = ({ 
  results, 
  query, 
  loading, 
  hasIndex 
}) => {
  // Show empty result only if there's a query, index, no loading and no results
  const showEmptyResults = query && results.length === 0 && !loading && hasIndex;

  return (
    <>
      {/* Search results */}
      {results.length > 0 && (
        <div>
          <h3 style={{ color: '#333', marginBottom: '15px' }}>
            Search Results ({results.length} pages found)
          </h3>
          
          {results.map((page) => (
            <div key={page.url} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: '#f9f9f9',
              color: '#333'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '10px' 
              }}>
                <h4 style={{ margin: 0, color: '#007bff' }}>
                  {page.title}
                </h4>
                <span style={{
                  backgroundColor: '#007bff',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {(page.maxSimilarity * 100).toFixed(1)}% match
                </span>
              </div>
              
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                {page.url}
              </div>
              
              {page.chunks.slice(0, 2).map((chunk, chunkIndex) => (
                <div key={chunkIndex} style={{
                  backgroundColor: 'white',
                  padding: '10px',
                  borderRadius: '5px',
                  marginBottom: '8px',
                  border: '1px solid #eee'
                }}>
                  <div 
                    style={{ lineHeight: '1.5' }}
                    dangerouslySetInnerHTML={{ 
                      __html: highlightQuery(chunk.text, query) 
                    }}
                  />
                  <div style={{ fontSize: '11px', color: '#999', marginTop: '5px' }}>
                    Relevance: {(chunk.similarity * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
              
              {page.chunks.length > 2 && (
                <div style={{ fontSize: '12px', color: '#666', fontStyle: 'italic' }}>
                  + {page.chunks.length - 2} more relevant sections...
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {/* Empty results */}
      {showEmptyResults && (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          color: '#666',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🤷‍♂️</div>
          <div>No relevant results found for "{query}"</div>
          <div style={{ fontSize: '14px', marginTop: '10px' }}>
            Try different keywords or check the suggested searches above.
          </div>
        </div>
      )}
    </>
  );
};

export default SearchResults;