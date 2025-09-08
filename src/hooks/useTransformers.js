import { useState, useEffect, useRef } from 'react';

/**
 * Hook for working with Transformers.js
 * @returns {Object} - Object with state and methods
 */
export const useTransformers = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initAttempts, setInitAttempts] = useState(0);
  
  const embedderRef = useRef(null);

  // Initialize on mount
  useEffect(() => {
    initializeEmbedder();
  }, []);

  /**
   * Initializes Transformers.js with fallback to multiple CDNs
   */
  const initializeEmbedder = async () => {
    try {
      setLoading(true);
      setError(null);
      setInitAttempts(prev => prev + 1);
      
      // Check global object
      if (window.transformers) {
        console.log('Using existing transformers instance');
        embedderRef.current = await window.transformers.pipeline(
          'feature-extraction',
          'Xenova/all-MiniLM-L6-v2'  // Better quality, larger size 23mb
        );
        setIsInitialized(true);
        setLoading(false);
        return;
      }
      
      console.log('Loading Transformers.js...');
      
      // Dynamic import with multiple attempts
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
      
      // Settings for browser operation
      transformers.env.allowRemoteModels = true;
      transformers.env.allowLocalModels = false;
      
      console.log('Creating pipeline...');
      embedderRef.current = await transformers.pipeline(
        'feature-extraction',
        'Xenova/all-MiniLM-L6-v2'  // Better quality, larger size
      );
      
      // Save for reuse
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
   * Creates embedding for text
   * @param {string} text - Text to process
   * @returns {Promise<Array>} - Embedding vector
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