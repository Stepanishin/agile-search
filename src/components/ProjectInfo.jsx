import React from 'react';

/**
 * Component with information about how the application works
 */
const ProjectInfo = ({ pagesCount = 6 }) => {
  return (
    <div style={{
      marginTop: '40px',
      padding: '20px',
      backgroundColor: '#e9ecef',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#495057'
    }}>
      <h4 style={{ marginTop: 0 }}>How it works:</h4>
      <ol style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
        <li>{pagesCount > 0 ? `After loading ${pagesCount} real web pages, they are automatically indexed` : 'Load real web pages from URLs, then they are automatically indexed'}</li>
        <li>Content is split into chunks and converted to embeddings using AI</li>
        <li>Search queries are converted to embeddings and compared using cosine similarity</li>
        <li>Results are ranked by relevance and grouped by page</li>
      </ol>
      <p style={{ marginBottom: 0, fontStyle: 'italic' }}>
        🔒 Everything runs locally in your browser - no data is sent to external servers!
      </p>
    </div>
  );
};

export default ProjectInfo;