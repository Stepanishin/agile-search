/**
 * Утилиты для статического извлечения контента из React компонентов
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { About, Info, Description } from '../pages';

/**
 * Статически рендерит React компонент и извлекает его текстовый контент
 * @param {React.Component} Component - React компонент для рендеринга
 * @param {string} name - Имя компонента для логов
 * @returns {Promise<string>} - Извлеченный текстовый контент
 */
const renderComponentToText = async (Component, name) => {
  return new Promise((resolve, reject) => {
    try {
      // Создаем временный DOM элемент
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.top = '-9999px';
      tempContainer.style.width = '1px';
      tempContainer.style.height = '1px';
      tempContainer.style.overflow = 'hidden';
      
      document.body.appendChild(tempContainer);
      
      // Создаем React root и рендерим компонент
      const root = createRoot(tempContainer);
      
      // Рендерим компонент
      root.render(Component);
      
      // Ждем рендеринга
      setTimeout(() => {
        try {
          // Извлекаем текстовый контент
          const textContent = tempContainer.textContent || tempContainer.innerText || '';
          
          // Очищаем контент
          const cleanedContent = textContent
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/\n\s*\n/g, '\n');
          
          console.log(`📄 Extracted ${cleanedContent.length} characters from ${name} component`);
          
          // Очистка
          root.unmount();
          document.body.removeChild(tempContainer);
          
          if (cleanedContent.length < 50) {
            reject(new Error(`Content too short for ${name}: ${cleanedContent.length} characters`));
          } else {
            resolve(cleanedContent);
          }
          
        } catch (error) {
          // Очистка в случае ошибки
          try {
            root.unmount();
            document.body.removeChild(tempContainer);
          } catch (cleanupError) {
            console.warn('Cleanup error:', cleanupError);
          }
          reject(error);
        }
      }, 100); // Короткая задержка для рендеринга
      
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Извлекает заголовок из React компонента
 * @param {React.Component} Component - React компонент
 * @param {string} fallbackTitle - Резервный заголовок
 * @returns {Promise<string>} - Заголовок страницы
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
          // Ищем первый h1
          const h1Element = tempContainer.querySelector('h1');
          let title = fallbackTitle;
          
          if (h1Element) {
            title = h1Element.textContent || h1Element.innerText || fallbackTitle;
            title = title.replace(/[🤖📖📋]/gu, '').trim(); // Убираем эмодзи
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
 * Загружает контент всех SPA страниц статически
 * @param {Function} onProgress - Callback для отслеживания прогресса
 * @returns {Promise<Object>} - Результаты загрузки
 */
export const loadAllSPAPagesStatically = async (onProgress = null) => {
  const spaComponents = [
    { 
      component: React.createElement(About), 
      name: 'About', 
      path: '/about',
      fallbackTitle: 'О нашем проекте'
    },
    { 
      component: React.createElement(Info), 
      name: 'Info', 
      path: '/info',
      fallbackTitle: 'Информация и FAQ'
    },
    { 
      component: React.createElement(Description), 
      name: 'Description', 
      path: '/description',
      fallbackTitle: 'Подробное описание'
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
      
      // Извлекаем заголовок и контент параллельно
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
      
      // Небольшая пауза между компонентами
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
 * Добавляет текущую страницу к результатам, если мы на главной
 * @param {Array} existingResults - Существующие результаты
 * @returns {Array} - Результаты с добавленной главной страницей
 */
export const addCurrentPageIfHome = (existingResults = []) => {
  if (window.location.pathname === '/') {
    try {
      // Извлекаем контент главной страницы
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