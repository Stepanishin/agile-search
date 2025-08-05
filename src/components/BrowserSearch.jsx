import React, { useState } from 'react';
import { useTransformers, useSearch } from '../hooks';
import ModelStatus from './ModelStatus';
import URLInput from './URLInput';
import IndexingControls from './IndexingControls';
import SearchInput from './SearchInput';
import SearchResults from './SearchResults';
import ProjectInfo from './ProjectInfo';

/**
 * Главный компонент browser-based поиска
 */
const BrowserSearch = () => {
  const [query, setQuery] = useState('');
  const [realPages, setRealPages] = useState([]);
  const [isLoadingPages, setIsLoadingPages] = useState(false);
  
  // Хук для работы с Transformers.js
  const {
    isInitialized,
    loading: modelLoading,
    error,
    initAttempts,
    initializeEmbedder,
    createEmbedding
  } = useTransformers();
  
  // Хук для поиска с автоматической индексацией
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

  // Обработчики событий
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
      maxWidth: '800px', 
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
      
      {/* Статус загрузки модели */}
      <ModelStatus
        isInitialized={isInitialized}
        loading={modelLoading}
        error={error}
        initAttempts={initAttempts}
        onRetry={initializeEmbedder}
      />

      {/* Загрузка реальных страниц */}
      {isInitialized && (
        <URLInput
          onPagesLoaded={handlePagesLoaded}
          isLoading={isLoadingPages}
          setIsLoading={setIsLoadingPages}
        />
      )}

      {/* Управление индексацией */}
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
      
      {/* Поле поиска */}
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

      {/* Результаты поиска */}
      <SearchResults
        results={results}
        query={query}
        loading={searchLoading}
        hasIndex={hasIndex}
      />

      {/* Информация о проекте */}
      <ProjectInfo pagesCount={realPages.length} />
    </div>
  );
};

export default BrowserSearch;