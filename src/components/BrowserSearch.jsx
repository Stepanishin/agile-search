import React, { useState } from 'react';
import { useTransformers, useSearch } from '../hooks';
import ModelStatus from './ModelStatus';
import URLInput from './URLInput';
import IndexingControls from './IndexingControls';
import SearchInput from './SearchInput';
import SearchResults from './SearchResults';
import ProjectInfo from './ProjectInfo';

/**
 * Main browser-based search component
 */
const BrowserSearch = () => {
  const [query, setQuery] = useState('');
  const [realPages, setRealPages] = useState([]);
  const [isLoadingPages, setIsLoadingPages] = useState(false);
  
  // Hook for working with Transformers.js
  const {
    isInitialized,
    loading: modelLoading,
    error,
    initAttempts,
    initializeEmbedder,
    createEmbedding
  } = useTransformers();
  
  // Hook for search with automatic indexing
  const {
    isIndexing,
    indexStats,
    results,
    loading: searchLoading,
    isAutoIndexed,
    reindexPages,
    performSearch,
    hasIndex
  } = useSearch(createEmbedding, realPages, isInitialized);

  // Event handlers
  const handlePagesLoaded = (pages) => {
    setRealPages(pages);
    console.log(`Loaded ${pages.length} real pages for indexing`);
  };

  const handleReindex = () => {
    if (realPages.length > 0) {
      reindexPages(realPages);
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      performSearch(query);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={{ 
      maxWidth: '100%', 
      margin: '0 auto', 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif' 
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        color: '#333', 
        marginBottom: '30px' 
      }}>
        🔍 Browser-Based Multi-Page Search
      </h1>
      
      {/* Model loading status */}
      <ModelStatus
        isInitialized={isInitialized}
        loading={modelLoading}
        error={error}
        initAttempts={initAttempts}
        onRetry={initializeEmbedder}
      />

      {/* Load real web pages */}
      {isInitialized && (
        <URLInput
          onPagesLoaded={handlePagesLoaded}
          isLoading={isLoadingPages}
          setIsLoading={setIsLoadingPages}
        />
      )}

      {/* Indexing controls */}
      {realPages.length > 0 && (
        <IndexingControls
          isIndexing={isIndexing}
          indexStats={indexStats}
          isAutoIndexed={isAutoIndexed}
          onReindex={handleReindex}
          isInitialized={isInitialized}
          pagesCount={realPages.length}
        />
      )}
      
      {/* Search input */}
      {indexStats.chunks > 0 && (
        <SearchInput
          query={query}
          onChange={setQuery}
          onSearch={handleSearch}
          onKeyPress={handleKeyPress}
          loading={searchLoading}
          hasIndex={hasIndex}
        />
      )}

      {/* Search results */}
      <SearchResults
        results={results}
        query={query}
        loading={searchLoading}
        hasIndex={hasIndex}
      />

      {/* Project information */}
      <ProjectInfo pagesCount={realPages.length} />
    </div>
  );
};

export default BrowserSearch;