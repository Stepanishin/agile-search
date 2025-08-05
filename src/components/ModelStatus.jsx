import React from 'react';

/**
 * Компонент отображения статуса загрузки AI модели
 */
const ModelStatus = ({ 
  isInitialized, 
  loading, 
  error, 
  initAttempts, 
  onRetry 
}) => {
  const getStatusStyle = () => {
    if (isInitialized) return { backgroundColor: '#e8f5e8', border: '1px solid #28a745' };
    if (error) return { backgroundColor: '#f8d7da', border: '1px solid #dc3545' };
    return { backgroundColor: '#fff3cd', border: '1px solid #ffc107' };
  };

  return (
    <div style={{ 
      ...getStatusStyle(),
      borderRadius: '5px',
      padding: '15px',
      marginBottom: '20px',
      textAlign: 'center'
    }}>
      {loading && !isInitialized ? (
        <div>
          <div>⏳ Loading AI model... (Attempt {initAttempts})</div>
          <div style={{ fontSize: '12px', marginTop: '8px', color: '#666' }}>
            This may take 30-60 seconds on first load. The model is ~25MB.
          </div>
        </div>
      ) : isInitialized ? (
        <div>✅ AI model loaded and ready!</div>
      ) : error ? (
        <div>
          <div>❌ Failed to load AI model: {error}</div>
          <div style={{ marginTop: '10px' }}>
            <button
              onClick={onRetry}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              🔄 Retry Loading
            </button>
          </div>
          <div style={{ fontSize: '12px', marginTop: '8px', color: '#666' }}>
            Check browser console (F12) for detailed error information
          </div>
        </div>
      ) : (
        <div>⚠️ Model not initialized</div>
      )}
    </div>
  );
};

export default ModelStatus;