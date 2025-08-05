import React, { useState } from 'react';
import { useTransformers, useSearch } from '../hooks';
import { testPages } from '../utils';
import ModelStatus from './ModelStatus';
import IndexingControls from './IndexingControls';
import SearchInput from './SearchInput';
import SearchResults from './SearchResults';
import ProjectInfo from './ProjectInfo';

/**
 * Главный компонент browser-based поиска
 */
const BrowserSearch = () => {
  const [query, setQuery] = useState('');
  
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
  } = useSearch(createEmbedding, testPages, isInitialized);

  // Обработчики событий
  const handleReindex = () => {
    reindexPages(testPages);
  };

  const handleSearch = () => {
    if (query.trim()) {
      performSearch(query);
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

      {/* Управление индексацией */}
      <IndexingControls
        isIndexing={isIndexing}
        indexStats={indexStats}
        isAutoIndexed={isAutoIndexed}
        onReindex={handleReindex}
        isInitialized={isInitialized}
        pagesCount={testPages.length}
      />
      
      {/* Поле поиска */}
      <SearchInput
        query={query}
        onChange={setQuery}
        onSearch={handleSearch}
        loading={searchLoading}
        hasIndex={hasIndex}
      />

      {/* Результаты поиска */}
      <SearchResults
        results={results}
        query={query}
        loading={searchLoading}
        hasIndex={hasIndex}
      />

      {/* Информация о проекте */}
      <ProjectInfo pagesCount={testPages.length} />
    </div>
  );
};

export default BrowserSearch;