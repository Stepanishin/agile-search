import React, { useState } from 'react';
import { fetchMultiplePages, DEMO_URLS, extractCurrentPageContent } from '../utils/pageFetcher';
import { loadAllSPAPagesStatically, addCurrentPageIfHome } from '../utils/staticContentExtractor';

/**
 * Component for URL input and fetching real pages
 */
const URLInput = ({ onPagesLoaded, isLoading, setIsLoading }) => {
  const [urls, setUrls] = useState('');
  const [progress, setProgress] = useState(null);
  const [lastResults, setLastResults] = useState(null);

  const handleLoadDemoPages = async () => {
    await handleFetchPages(DEMO_URLS);
  };

  const handleLoadCurrentPage = async () => {
    setIsLoading(true);
    setProgress({ current: 0, total: 1, status: 'starting' });

    try {
      setProgress({ current: 1, total: 1, status: 'fetching', url: window.location.href });
      
      const currentPageData = extractCurrentPageContent();
      const results = [currentPageData];
      const errors = [];

      setLastResults({ results, errors });
      onPagesLoaded(results);
      
      setProgress({ current: 1, total: 1, status: 'completed' });
      
    } catch (error) {
      console.error('Failed to load current page:', error);
      const errors = [{ url: window.location.href, error: error.message }];
      setLastResults({ results: [], errors });
      setProgress({ status: 'error', message: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadAllSPAPages = async () => {
    setIsLoading(true);
    setProgress({ current: 0, total: 3, status: 'starting' });

    try {
      const { results, errors } = await loadAllSPAPagesStatically((progressInfo) => {
        setProgress({
          ...progressInfo,
          status: progressInfo.status,
          pageName: progressInfo.pageName
        });
      });

      // Add current page if we're on the homepage
      const finalResults = addCurrentPageIfHome(results);

      setLastResults({ results: finalResults, errors });
      
      if (finalResults.length > 0) {
        onPagesLoaded(finalResults);
        setProgress({ current: finalResults.length, total: 3, status: 'completed' });
      } else {
        setProgress({ status: 'error', message: 'No SPA pages could be loaded' });
      }

    } catch (error) {
      console.error('Failed to load SPA pages:', error);
      setProgress({ status: 'error', message: error.message });
    } finally {
      setIsLoading(false);
    }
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
      
      {/* SPA Warning */}
      <div style={{
        backgroundColor: '#fff3cd',
        border: '1px solid #ffeaa7',
        borderRadius: '5px',
        padding: '15px',
        marginBottom: '15px',
        fontSize: '13px'
      }}>
        <div style={{ fontWeight: 'bold', color: '#856404', marginBottom: '8px' }}>
          ⚠️ Important about React pages (SPA)
        </div>
        <div style={{ color: '#856404' }}>
          React pages of this application (About, Info, Description) are now loaded statically without navigation. 
          Use <strong>"🔄 Load All SPA Pages"</strong> for fast loading of all application pages 
          or <strong>"📄 Load Current Page"</strong> for the current page.
          <br />
          <strong>💡 Tip:</strong> The new approach works instantly and doesn't cause visible transitions between pages!
        </div>
      </div>
      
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

        <button
          onClick={handleLoadCurrentPage}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? '#6c757d' : '#17a2b8',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {isLoading ? '⏳ Loading...' : '📄 Load Current Page'}
        </button>

        <button
          onClick={handleLoadAllSPAPages}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? '#6c757d' : '#6f42c1',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {isLoading ? '⏳ Loading...' : '🔄 Load All SPA Pages'}
        </button>

        <button
          onClick={() => console.clear()}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? '#6c757d' : '#6c757d',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '5px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '12px',
            fontWeight: '500'
          }}
        >
          🧹 Clear Console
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
                {progress.pageName ? (
                  <>📡 Loading ({progress.current}/{progress.total}): {progress.pageName} Page</>
                ) : (
                  <>📡 Fetching ({progress.current}/{progress.total}): {progress.url}</>
                )}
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
              ✅ Successfully loaded: {progress.pageName ? `${progress.pageName} Page` : progress.data.title} ({progress.data.wordCount} words)
            </div>
          )}
          
          {progress.status === 'error' && (
            <div style={{ color: '#dc3545' }}>
              ❌ Failed to load {progress.url}: {progress.error}
            </div>
          )}
          
          {progress.status === 'completed' && (
            <div style={{ color: '#28a745', fontWeight: 'bold' }}>
              🎉 Loading completed! {lastResults?.results?.length || 0} pages successfully loaded.
              {lastResults?.results?.length > 0 && (
                <div style={{ fontSize: '12px', marginTop: '5px', color: '#666' }}>
                  Total words indexed: {lastResults.results.reduce((sum, page) => sum + (page.wordCount || 0), 0)} words
                </div>
              )}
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
          
          <div style={{ marginBottom: '8px', color: '#28a745' }}>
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
        <br />• <strong>"🔄 Load All SPA Pages"</strong> automatically loads Home, About, Info, Description pages
        <br />• <strong>"📄 Load Current Page"</strong> extracts content from the currently visible page
        <br />• <strong>"🎯 Demo Pages"</strong> loads guaranteed working external examples  
        <br />• Some external sites may block requests due to CORS policies
        <br />• Loading may take 10-30 seconds depending on page size
        <br />• Pages are parsed to extract main text content only
      </div>
    </div>
  );
};

export default URLInput;