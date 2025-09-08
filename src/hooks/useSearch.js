import { useState, useRef, useEffect, useCallback } from 'react';
import { splitIntoChunks, cosineSimilarity, groupResultsByPage } from '../utils';

/**
 * Hook for working with search and indexing
 * @param {Function} createEmbedding - Function for creating embeddings
 * @param {Array} autoIndexPages - Array of pages for automatic indexing
 * @param {boolean} isModelInitialized - Model initialization flag
 * @returns {Object} - Object with state and search methods
 */
export const useSearch = (createEmbedding, autoIndexPages = [], isModelInitialized = false) => {
  const [isIndexing, setIsIndexing] = useState(false);
  const [indexStats, setIndexStats] = useState({ pages: 0, chunks: 0 });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAutoIndexed, setIsAutoIndexed] = useState(false);
  
  const indexRef = useRef([]);

  /**
   * Indexes an array of pages
   * @param {Array} pages - Array of pages to index
   */
  const indexPages = useCallback(async (pages) => {
    if (!createEmbedding) {
      console.error('createEmbedding function is not available');
      return Promise.reject(new Error('createEmbedding function is not available'));
    }
    
    setIsIndexing(true);
    indexRef.current = [];
    
    try {
      console.log(`Starting to index ${pages.length} pages...`);
      
      for (const page of pages) {
        // Split content into chunks
        const chunks = splitIntoChunks(page.content);
        console.log(`Processing page "${page.title}" with ${chunks.length} chunks`);
        
        for (const chunk of chunks) {
          // Create embedding for each chunk
          const embedding = await createEmbedding(chunk);
          
          indexRef.current.push({
            url: page.url,
            title: page.title,
            text: chunk,
            embedding
          });
        }
      }
      
      setIndexStats({
        pages: pages.length,
        chunks: indexRef.current.length
      });
      
      console.log(`✅ Successfully indexed ${pages.length} pages with ${indexRef.current.length} chunks`);
      return Promise.resolve();
    } catch (error) {
      console.error('❌ Indexing failed:', error);
      return Promise.reject(error);
    } finally {
      setIsIndexing(false);
    }
  }, [createEmbedding]);

  // Automatic indexing after model loading
  useEffect(() => {
    if (createEmbedding && isModelInitialized && autoIndexPages.length > 0 && !isAutoIndexed && !isIndexing) {
      console.log('Starting automatic indexing...', { pagesCount: autoIndexPages.length });
      indexPages(autoIndexPages).then(() => {
        setIsAutoIndexed(true);
        console.log('Automatic indexing completed successfully');
      }).catch((error) => {
        console.error('Automatic indexing failed:', error);
      });
    }
  }, [createEmbedding, isModelInitialized, autoIndexPages, isAutoIndexed, isIndexing, indexPages]);

  /**
   * Performs search on the index
   * @param {string} query - Search query
   * @returns {Promise<Array>} - Search results
   */
  const performSearch = useCallback(async (query) => {
    if (!query.trim() || !createEmbedding || indexRef.current.length === 0) {
      setResults([]);
      return [];
    }
    
    setLoading(true);
    
    try {
      // Create embedding for search query
      const queryEmbedding = await createEmbedding(query);
      
      // Calculate similarity for all chunks
      const similarities = indexRef.current.map(item => ({
        ...item,
        similarity: cosineSimilarity(queryEmbedding, item.embedding)
      }));
      
      // Group results by pages
      const groupedResults = groupResultsByPage(similarities, 0.05, 8, query);
      
      setResults(groupedResults);
      setLoading(false);
      
      return groupedResults;
    } catch (error) {
      console.error('Search failed:', error);
      setLoading(false);
      return [];
    }
  }, [createEmbedding]);

  /**
   * Clears index and results
   */
  const clearIndex = useCallback(() => {
    indexRef.current = [];
    setIndexStats({ pages: 0, chunks: 0 });
    setResults([]);
    setIsAutoIndexed(false);
  }, []);

  /**
   * Force reindexing
   * @param {Array} pages - Array of pages to reindex
   */
  const reindexPages = useCallback((pages) => {
    setIsAutoIndexed(false);
    clearIndex();
    indexPages(pages);
  }, [clearIndex, indexPages]);

  console.log(indexStats);

  return {
    isIndexing,
    indexStats,
    results,
    loading,
    isAutoIndexed,
    indexPages,
    performSearch,
    reindexPages,
    clearIndex,
    hasIndex: indexRef.current.length > 0
  };
};