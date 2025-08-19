import { useState, useRef, useEffect, useCallback } from 'react';
import { splitIntoChunks, cosineSimilarity, groupResultsByPage } from '../utils';

/**
 * Хук для работы с поиском и индексацией
 * @param {Function} createEmbedding - Функция создания embeddings
 * @param {Array} autoIndexPages - Массив страниц для автоматической индексации
 * @param {boolean} isModelInitialized - Флаг инициализации модели
 * @returns {Object} - Объект с состоянием и методами поиска
 */
export const useSearch = (createEmbedding, autoIndexPages = [], isModelInitialized = false) => {
  const [isIndexing, setIsIndexing] = useState(false);
  const [indexStats, setIndexStats] = useState({ pages: 0, chunks: 0 });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAutoIndexed, setIsAutoIndexed] = useState(false);
  
  const indexRef = useRef([]);

  /**
   * Индексирует массив страниц
   * @param {Array} pages - Массив страниц для индексации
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
        // Разбиваем контент на чанки
        const chunks = splitIntoChunks(page.content);
        console.log(`Processing page "${page.title}" with ${chunks.length} chunks`);
        
        for (const chunk of chunks) {
          // Создаем embedding для каждого чанка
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

  // Автоматическая индексация после загрузки модели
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
   * Выполняет поиск по индексу
   * @param {string} query - Поисковый запрос
   * @returns {Promise<Array>} - Результаты поиска
   */
  const performSearch = useCallback(async (query) => {
    if (!query.trim() || !createEmbedding || indexRef.current.length === 0) {
      setResults([]);
      return [];
    }
    
    setLoading(true);
    
    try {
      // Создаем embedding для поискового запроса
      const queryEmbedding = await createEmbedding(query);
      
      // Вычисляем similarity для всех чанков
      const similarities = indexRef.current.map(item => ({
        ...item,
        similarity: cosineSimilarity(queryEmbedding, item.embedding)
      }));
      
      // Группируем результаты по страницам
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
   * Очищает индекс и результаты
   */
  const clearIndex = useCallback(() => {
    indexRef.current = [];
    setIndexStats({ pages: 0, chunks: 0 });
    setResults([]);
    setIsAutoIndexed(false);
  }, []);

  /**
   * Принудительная переиндексация
   * @param {Array} pages - Массив страниц для переиндексации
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