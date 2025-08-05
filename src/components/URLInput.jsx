import React, { useState } from 'react';
import { fetchMultiplePages, DEMO_URLS } from '../utils/pageFetcher';

/**
 * Компонент для ввода URL и получения реальных страниц
 */
const URLInput = ({ onPagesLoaded, isLoading, setIsLoading }) => {
  const [urls, setUrls] = useState('');
  const [progress, setProgress] = useState(null);
  const [lastResults, setLastResults] = useState(null);

  const handleLoadDemoPages = async () => {
    await handleFetchPages(DEMO_URLS);
  };

  const handleFetchPages = async (urlList = null) => {
    const urlsToFetch = urlList || urls.split('\n').filter(url => url.trim());
    
    if (urlsToFetch.length === 0) {
      alert('Please enter at least one URL');
      return;
    }

    setIsLoading(true);
    setProgress({ current: 0, total: urlsToFetch.length, status: 'starting' });

    try {
      const { results, errors } = await fetchMultiplePages(urlsToFetch, (progressInfo) => {
        setProgress(progressInfo);
      });

      setLastResults({ results, errors });
      
      if (results.length > 0) {
        onPagesLoaded(results);
        setProgress({ current: results.length, total: urlsToFetch.length, status: 'completed' });
      } else {
        setProgress({ status: 'error', message: 'No pages could be loaded' });
      }

    } catch (error) {
      console.error('Failed to fetch pages:', error);
      setProgress({ status: 'error', message: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>
        🌐 Load Real Web Pages
      </h3>
      
      {/* URL Input Area */}
      <div style={{ marginBottom: '15px' }}>
        <textarea
          value={urls}
          onChange={(e) => setUrls(e.target.value)}
          placeholder="Enter URLs (one per line):
https://example.com/page1
https://example.com/page2
https://example.com/page3"
          style={{
            width: '100%',
            height: '120px',
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ddd',
            fontSize: '14px',
            fontFamily: 'monospace',
            resize: 'vertical'
          }}
          disabled={isLoading}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button
          onClick={() => handleFetchPages()}
          disabled={isLoading || !urls.trim()}
          style={{
            backgroundColor: isLoading ? '#6c757d' : '#007bff',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {isLoading ? '⏳ Loading Pages...' : '🚀 Load Pages'}
        </button>

        <button
          onClick={handleLoadDemoPages}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? '#6c757d' : '#28a745',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {isLoading ? '⏳ Loading...' : '🎯 Load Demo Pages'}
        </button>

        {urls && (
          <button
            onClick={() => setUrls('')}
            disabled={isLoading}
            style={{
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: '14px'
            }}
          >
            🗑️ Clear
          </button>
        )}
      </div>

      {/* Progress Indicator */}
      {progress && (
        <div style={{
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: '5px',
          padding: '15px',
          marginBottom: '15px'
        }}>
          {progress.status === 'starting' && (
            <div style={{ color: '#666' }}>
              🚀 Starting to fetch {progress.total} pages...
            </div>
          )}
          
          {progress.status === 'fetching' && (
            <div>
              <div style={{ marginBottom: '8px', color: '#333' }}>
                📡 Fetching ({progress.current}/{progress.total}): {progress.url}
              </div>
              <div style={{
                backgroundColor: '#e9ecef',
                borderRadius: '10px',
                height: '8px',
                overflow: 'hidden'
              }}>
                <div style={{
                  backgroundColor: '#007bff',
                  height: '100%',
                  width: `${(progress.current / progress.total) * 100}%`,
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>
          )}
          
          {progress.status === 'success' && (
            <div style={{ color: '#28a745' }}>
              ✅ Successfully loaded: {progress.data.title} ({progress.data.wordCount} words)
            </div>
          )}
          
          {progress.status === 'error' && (
            <div style={{ color: '#dc3545' }}>
              ❌ Failed to load {progress.url}: {progress.error}
            </div>
          )}
          
          {progress.status === 'completed' && (
            <div style={{ color: '#28a745' }}>
              🎉 Completed! Loaded {progress.current} pages successfully.
            </div>
          )}
        </div>
      )}

      {/* Results Summary */}
      {lastResults && !isLoading && (
        <div style={{
          backgroundColor: '#e8f5e8',
          border: '1px solid #28a745',
          borderRadius: '5px',
          padding: '15px',
          fontSize: '14px'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '10px', color: '#28a745' }}>
            📊 Loading Results:
          </div>
          
          <div style={{ marginBottom: '8px' }}>
            ✅ Successfully loaded: <strong>{lastResults.results.length}</strong> pages
          </div>
          
          {lastResults.errors.length > 0 && (
            <div style={{ marginBottom: '8px', color: '#dc3545' }}>
              ❌ Failed to load: <strong>{lastResults.errors.length}</strong> pages
            </div>
          )}
          
          {lastResults.results.length > 0 && (
            <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
              Total words: {lastResults.results.reduce((sum, page) => sum + page.wordCount, 0).toLocaleString()}
            </div>
          )}
          
          {lastResults.errors.length > 0 && (
            <details style={{ marginTop: '10px' }}>
              <summary style={{ cursor: 'pointer', color: '#dc3545' }}>
                View failed URLs ({lastResults.errors.length})
              </summary>
              <div style={{ marginTop: '8px', fontSize: '12px' }}>
                {lastResults.errors.map((error, index) => (
                  <div key={index} style={{ margin: '4px 0', color: '#666' }}>
                    • {error.url}: {error.error}
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      )}

      {/* Helper Text */}
      <div style={{ 
        fontSize: '12px', 
        color: '#666', 
        marginTop: '10px',
        lineHeight: '1.4'
      }}>
        💡 <strong>Tips:</strong> 
        <br />• Some sites may block requests due to CORS policies
        <br />• Try "Demo Pages" for guaranteed working examples
        <br />• Loading may take 10-30 seconds depending on page size
        <br />• Pages are parsed to extract main text content only
      </div>
    </div>
  );
};

export default URLInput;