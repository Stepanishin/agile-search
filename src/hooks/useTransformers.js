import { useState, useEffect, useRef } from 'react';

/**
 * Хук для работы с Transformers.js
 * @returns {Object} - Объект с состоянием и методами
 */
export const useTransformers = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initAttempts, setInitAttempts] = useState(0);
  
  const embedderRef = useRef(null);

  // Инициализация при монтировании
  useEffect(() => {
    initializeEmbedder();
  }, []);

  /**
   * Инициализирует Transformers.js с fallback на несколько CDN
   */
  const initializeEmbedder = async () => {
    try {
      setLoading(true);
      setError(null);
      setInitAttempts(prev => prev + 1);
      
      // Проверяем глобальный объект
      if (window.transformers) {
        console.log('Using existing transformers instance');
        embedderRef.current = await window.transformers.pipeline(
          'feature-extraction',
          'Xenova/all-distilroberta-v1'  // Better quality, larger size
        );
        setIsInitialized(true);
        setLoading(false);
        return;
      }
      
      console.log('Loading Transformers.js...');
      
      // Динамический import с несколькими попытками
      const cdnUrls = [
        'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2',
        'https://unpkg.com/@xenova/transformers@2.17.2',
        'https://cdn.skypack.dev/@xenova/transformers@2.17.2'
      ];
      
      let transformers = null;
      
      for (const cdnUrl of cdnUrls) {
        try {
          console.log(`Trying CDN: ${cdnUrl}`);
          const module = await import(/* @vite-ignore */ cdnUrl);
          transformers = module;
          break;
        } catch (err) {
          console.warn(`Failed to load from ${cdnUrl}:`, err.message);
        }
      }
      
      if (!transformers) {
        throw new Error('Failed to load Transformers.js from all CDN sources');
      }
      
      // Настройки для работы в браузере
      transformers.env.allowRemoteModels = true;
      transformers.env.allowLocalModels = false;
      
      console.log('Creating pipeline...');
      embedderRef.current = await transformers.pipeline(
        'feature-extraction',
        'Xenova/all-distilroberta-v1'  // Better quality, larger size
      );
      
      // Сохраняем для повторного использования
      window.transformers = transformers;
      
      setIsInitialized(true);
      setLoading(false);
      console.log('Transformers.js initialized successfully!');
      
    } catch (error) {
      console.error('Failed to initialize embedder:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  /**
   * Создает embedding для текста
   * @param {string} text - Текст для обработки
   * @returns {Promise<Array>} - Embedding вектор
   */
  const createEmbedding = async (text) => {
    if (!embedderRef.current) {
      throw new Error('Embedder not initialized');
    }
    
    const embedding = await embedderRef.current(text, {
      pooling: 'mean',
      normalize: true
    });
    
    return Array.from(embedding.data);
  };

  return {
    isInitialized,
    loading,
    error,
    initAttempts,
    initializeEmbedder,
    createEmbedding,
    embedder: embedderRef.current
  };
};