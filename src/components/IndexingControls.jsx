import React from 'react';

/**
 * Компонент управления индексацией страниц
 */
const IndexingControls = ({ 
  isIndexing, 
  indexStats, 
  isAutoIndexed,
  onReindex,
  isInitialized,
  pagesCount
}) => {
  if (!isInitialized) return null;

  const getStatusMessage = () => {
    if (isIndexing) {
      return isAutoIndexed ? '⏳ Auto-indexing pages...' : '⏳ Indexing pages...';
    }
    if (indexStats.chunks > 0) {
      return '✅ Pages automatically indexed and ready for search!';
    }
    return '⏳ Waiting for automatic indexing...';
  };

  const getButtonText = () => {
    if (isIndexing) return '⏳ Indexing...';
    if (indexStats.chunks > 0) return '🔄 Re-index Pages';
    return '📚 Index Pages';
  };

  return (
    <div style={{ marginBottom: '20px', textAlign: 'center' }}>
      {/* Статус автоматической индексации */}
      <div style={{ 
        marginBottom: '15px', 
        color: isIndexing ? '#666' : indexStats.chunks > 0 ? '#28a745' : '#666',
        fontSize: '14px',
        fontWeight: '500'
      }}>
        {getStatusMessage()}
        {pagesCount > 0 && (
          <div style={{ fontSize: '12px', marginTop: '5px', color: '#666' }}>
            Source pages loaded: {pagesCount}
          </div>
        )}
      </div>
      
      {/* Кнопка переиндексации (показываем только если есть индекс) */}
      {indexStats.chunks > 0 && (
        <button
          onClick={onReindex}
          disabled={isIndexing}
          style={{
            backgroundColor: isIndexing ? '#6c757d' : '#6c757d',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: isIndexing ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            marginRight: '10px'
          }}
        >
          {getButtonText()}
        </button>
      )}
      
      {/* Статистика индексации */}
      {indexStats.chunks > 0 && (
        <div style={{ color: '#666', fontSize: '12px', marginTop: '8px' }}>
          📊 Indexed: {indexStats.pages} pages, {indexStats.chunks} chunks
        </div>
      )}
    </div>
  );
};

export default IndexingControls;