/**
 * Utilities for static content extraction from React components
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { About, Info, Description } from '../pages';

/**
 * Statically renders React component and extracts its text content
 * @param {React.Component} Component - React component to render
 * @param {string} name - Component name for logs
 * @returns {Promise<string>} - Extracted text content
 */
const renderComponentToText = async (Component, name) => {
  return new Promise((resolve, reject) => {
    try {
      // Create temporary DOM element
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.top = '-9999px';
      tempContainer.style.width = '1px';
      tempContainer.style.height = '1px';
      tempContainer.style.overflow = 'hidden';
      
      document.body.appendChild(tempContainer);
      
      // Create React root and render component
      const root = createRoot(tempContainer);
      
      // Render component
      root.render(Component);
      
      // Wait for rendering
      setTimeout(() => {
        try {
          // Extract text content
          const textContent = tempContainer.textContent || tempContainer.innerText || '';
          
          // Clean content
          const cleanedContent = textContent
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/\n\s*\n/g, '\n');
          
          console.log(`📄 Extracted ${cleanedContent.length} characters from ${name} component`);
          
          // Cleanup
          root.unmount();
          document.body.removeChild(tempContainer);
          
          if (cleanedContent.length < 50) {
            reject(new Error(`Content too short for ${name}: ${cleanedContent.length} characters`));
          } else {
            resolve(cleanedContent);
          }
          
        } catch (error) {
          // Cleanup in case of error
          try {
            root.unmount();
            document.body.removeChild(tempContainer);
          } catch (cleanupError) {
            console.warn('Cleanup error:', cleanupError);
          }
          reject(error);
        }
      }, 100); // Short delay for rendering
      
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Extracts title from React component
 * @param {React.Component} Component - React component
 * @param {string} fallbackTitle - Fallback title
 * @returns {Promise<string>} - Page title
 */
const extractTitleFromComponent = async (Component, fallbackTitle) => {
  return new Promise((resolve) => {
    try {
      const tempContainer = document.createElement('div');
      tempContainer.style.display = 'none';
      document.body.appendChild(tempContainer);
      
      const root = createRoot(tempContainer);
      root.render(Component);
      
      setTimeout(() => {
        try {
          // Search for first h1
          const h1Element = tempContainer.querySelector('h1');
          let title = fallbackTitle;
          
          if (h1Element) {
            title = h1Element.textContent || h1Element.innerText || fallbackTitle;
            title = title.replace(/[🤖📖📋]/gu, '').trim(); // Remove emojis
          }
          
          root.unmount();
          document.body.removeChild(tempContainer);
          resolve(title);
          
        } catch {
          try {
            root.unmount();
            document.body.removeChild(tempContainer);
          } catch (cleanupError) {
            console.warn('Title extraction cleanup error:', cleanupError);
          }
          resolve(fallbackTitle);
        }
      }, 50);
      
    } catch {
      resolve(fallbackTitle);
    }
  });
};

/**
 * Loads content of all SPA pages statically
 * @param {Function} onProgress - Callback for progress tracking
 * @returns {Promise<Object>} - Loading results
 */
export const loadAllSPAPagesStatically = async (onProgress = null) => {
  const spaComponents = [
    { 
      component: React.createElement(About), 
      name: 'About', 
      path: '/about',
      fallbackTitle: 'About Our Project'
    },
    { 
      component: React.createElement(Info), 
      name: 'Info', 
      path: '/info',
      fallbackTitle: 'Information and FAQ'
    },
    { 
      component: React.createElement(Description), 
      name: 'Description', 
      path: '/description',
      fallbackTitle: 'Detailed Description'
    }
  ];
  
  const results = [];
  const errors = [];
  
  console.log(`🚀 Starting static extraction of ${spaComponents.length} SPA components...`);
  
  for (let i = 0; i < spaComponents.length; i++) {
    const { component, name, path, fallbackTitle } = spaComponents[i];
    const url = window.location.origin + path;
    
    console.log(`📄 Processing component ${i + 1}/${spaComponents.length}: ${name}`);
    
    try {
      if (onProgress) {
        onProgress({ 
          current: i + 1, 
          total: spaComponents.length, 
          url,
          status: 'fetching',
          pageName: name
        });
      }
      
      // Extract title and content in parallel
      const [title, content] = await Promise.all([
        extractTitleFromComponent(component, fallbackTitle),
        renderComponentToText(component, name)
      ]);
      
      const pageData = {
        url,
        title: `${name} Page - ${title}`,
        content,
        method: 'static-component',
        timestamp: new Date().toISOString(),
        wordCount: content.split(/\s+/).length
      };
      
      results.push(pageData);
      console.log(`✅ Successfully processed ${name}: ${pageData.wordCount} words`);
      
      if (onProgress) {
        onProgress({ 
          current: i + 1, 
          total: spaComponents.length, 
          url,
          status: 'success',
          data: pageData,
          pageName: name
        });
      }
      
      // Small pause between components
      if (i < spaComponents.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
    } catch (error) {
      console.error(`❌ Failed to process ${name}:`, error);
      const errorInfo = { 
        url, 
        error: error.message,
        pageName: name
      };
      errors.push(errorInfo);
      
      if (onProgress) {
        onProgress({ 
          current: i + 1, 
          total: spaComponents.length, 
          url,
          status: 'error',
          error: error.message,
          pageName: name
        });
      }
    }
  }
  
  console.log(`🏁 Finished static extraction. Success: ${results.length}, Errors: ${errors.length}`);
  console.log('results', results);
  return { results, errors };
};

/**
 * Adds current page to results if we're on the homepage
 * @param {Array} existingResults - Existing results
 * @returns {Array} - Results with added homepage
 */
export const addCurrentPageIfHome = (existingResults = []) => {
  if (window.location.pathname === '/') {
    try {
      // Extract homepage content
      const mainElement = document.querySelector('main');
      if (mainElement) {
        const content = (mainElement.textContent || mainElement.innerText || '')
          .replace(/\s+/g, ' ')
          .trim();
        
        if (content.length > 100) {
          const homePageData = {
            url: window.location.href,
            title: 'Home Page - Browser-Based Search',
            content,
            method: 'current-page',
            timestamp: new Date().toISOString(),
            wordCount: content.split(/\s+/).length
          };
          
          console.log(`📄 Added current home page: ${homePageData.wordCount} words`);
          return [homePageData, ...existingResults];
        }
      }
    } catch (error) {
      console.warn('Failed to extract current page content:', error);
    }
  }
  
  return existingResults;
};