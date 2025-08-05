/**
 * Утилиты для получения и парсинга веб-страниц
 */

/**
 * CORS прокси для обхода ограничений браузера
 * Можно использовать публичные прокси или свой
 */
const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
  'https://cors-anywhere.herokuapp.com/',
  'https://thingproxy.freeboard.io/fetch/'
];

/**
 * Извлекает текстовый контент из HTML
 * @param {string} html - HTML контент
 * @returns {string} - Очищенный текст
 */
export const extractTextFromHTML = (html) => {
  // Создаем временный DOM элемент
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  
  // Удаляем скрипты, стили и другие ненужные элементы
  const scriptsAndStyles = tempDiv.querySelectorAll('script, style, nav, header, footer, aside, .sidebar, .menu, .navigation');
  scriptsAndStyles.forEach(el => el.remove());
  
  // Извлекаем основной контент
  let mainContent = tempDiv.querySelector('main, article, .content, .post, .entry');
  if (!mainContent) {
    mainContent = tempDiv.querySelector('body') || tempDiv;
  }
  
  // Получаем текст и очищаем
  let text = mainContent.textContent || mainContent.innerText || '';
  
  // Очищаем от лишних пробелов и переносов
  text = text.replace(/\s+/g, ' ').trim();
  
  // Удаляем очень короткие строки (вероятно, мусор)
  const lines = text.split('\n').filter(line => line.trim().length > 10);
  
  return lines.join('\n');
};

/**
 * Извлекает заголовок страницы из HTML
 * @param {string} html - HTML контент
 * @returns {string} - Заголовок страницы
 */
export const extractTitleFromHTML = (html) => {
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleMatch) {
    return titleMatch[1].trim();
  }
  
  // Fallback: ищем h1
  const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  if (h1Match) {
    return h1Match[1].replace(/<[^>]+>/g, '').trim();
  }
  
  return 'Untitled Page';
};

/**
 * Получает HTML страницы через CORS прокси
 * @param {string} url - URL страницы
 * @param {number} proxyIndex - Индекс прокси для использования
 * @returns {Promise<string>} - HTML контент
 */
const fetchPageWithProxy = async (url, proxyIndex = 0) => {
  if (proxyIndex >= CORS_PROXIES.length) {
    throw new Error('All CORS proxies failed');
  }
  
  const proxyUrl = CORS_PROXIES[proxyIndex] + encodeURIComponent(url);
  
  try {
    const response = await fetch(proxyUrl, {
      method: 'GET',
      headers: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'User-Agent': 'Mozilla/5.0 (compatible; WebScraper/1.0)'
      },
      timeout: 10000
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.text();
  } catch (error) {
    console.warn(`Proxy ${proxyIndex} failed for ${url}:`, error.message);
    // Пробуем следующий прокси
    return fetchPageWithProxy(url, proxyIndex + 1);
  }
};

/**
 * Пытается получить страницу напрямую (без прокси)
 * @param {string} url - URL страницы
 * @returns {Promise<string>} - HTML контент
 */
const fetchPageDirect = async (url) => {
  const response = await fetch(url, {
    method: 'GET',
    mode: 'cors',
    headers: {
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
    }
  });
  
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  
  return await response.text();
};

/**
 * Получает и парсит веб-страницу
 * @param {string} url - URL страницы
 * @returns {Promise<Object>} - Объект с данными страницы
 */
export const fetchAndParsePage = async (url) => {
  try {
    // Нормализуем URL
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
    
    let html;
    let method = 'direct';
    
    try {
      // Сначала пробуем прямой запрос
      html = await fetchPageDirect(normalizedUrl);
    } catch {
      console.log(`Direct fetch failed for ${normalizedUrl}, trying with proxy...`);
      // Если не получилось напрямую, используем прокси
      html = await fetchPageWithProxy(normalizedUrl);
      method = 'proxy';
    }
    
    // Извлекаем данные
    const title = extractTitleFromHTML(html);
    const content = extractTextFromHTML(html);
    
    if (content.length < 100) {
      throw new Error('Page content is too short (probably blocked or invalid)');
    }
    
    return {
      url: normalizedUrl,
      title,
      content,
      method,
      timestamp: new Date().toISOString(),
      wordCount: content.split(/\s+/).length
    };
    
  } catch (error) {
    console.error(`Failed to fetch ${url}:`, error);
    throw new Error(`Failed to fetch page: ${error.message}`);
  }
};

/**
 * Получает несколько страниц параллельно
 * @param {string[]} urls - Массив URL
 * @param {Function} onProgress - Callback для отслеживания прогресса
 * @returns {Promise<Object[]>} - Массив объектов страниц
 */
export const fetchMultiplePages = async (urls, onProgress = null) => {
  const results = [];
  const errors = [];
  
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    
    try {
      if (onProgress) {
        onProgress({ current: i + 1, total: urls.length, url, status: 'fetching' });
      }
      
      const pageData = await fetchAndParsePage(url);
      results.push(pageData);
      
      if (onProgress) {
        onProgress({ current: i + 1, total: urls.length, url, status: 'success', data: pageData });
      }
      
      // Небольшая задержка между запросами для избежания rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (error) {
      const errorInfo = { url, error: error.message };
      errors.push(errorInfo);
      
      if (onProgress) {
        onProgress({ current: i + 1, total: urls.length, url, status: 'error', error: error.message });
      }
    }
  }
  
  return { results, errors };
};

/**
 * Извлекает контент текущей страницы браузера
 * @returns {Object} - Объект с данными текущей страницы
 */
export const extractCurrentPageContent = () => {
  try {
    // Убираем навигацию и служебные элементы
    const elementsToRemove = document.querySelectorAll('nav, .navigation, header, footer');
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = document.body.innerHTML;
    
    // Удаляем ненужные элементы из копии
    const tempElementsToRemove = tempContainer.querySelectorAll('nav, .navigation, header, footer, script, style');
    tempElementsToRemove.forEach(el => el.remove());
    
    // Ищем основной контент
    let mainContent = tempContainer.querySelector('main, [role="main"], .main-content');
    if (!mainContent) {
      mainContent = tempContainer;
    }
    
    const content = mainContent.textContent || mainContent.innerText || '';
    const cleanContent = content.replace(/\s+/g, ' ').trim();
    
    console.log(`📝 Extracted content length: ${cleanContent.length} characters`);
    console.log(`📝 First 200 chars: "${cleanContent.substring(0, 200)}..."`);
    
    if (cleanContent.length < 50) {
      throw new Error(`Current page content is too short (${cleanContent.length} chars): "${cleanContent}"`);
    }
    
    return {
      url: window.location.href,
      title: document.title || 'Current Page',
      content: cleanContent,
      method: 'current-page',
      timestamp: new Date().toISOString(),
      wordCount: cleanContent.split(/\s+/).length
    };
    
  } catch (error) {
    throw new Error(`Failed to extract current page: ${error.message}`);
  }
};

/**
 * Программно переходит на страницу, извлекает контент и возвращается
 * @param {string} path - Путь к странице (например, '/about')
 * @returns {Promise<Object>} - Данные страницы
 */
const extractPageContentWithNavigation = async (path) => {
  return new Promise((resolve, reject) => {
    const originalPath = window.location.pathname;
    console.log(`🔄 Navigating from ${originalPath} to ${path}`);
    
    let navigationCompleted = false;
    let timeoutId;
    
    const cleanup = () => {
      if (timeoutId) clearTimeout(timeoutId);
      navigationCompleted = true;
    };
    
    const returnToOriginal = () => {
      console.log(`🔙 Returning to original path: ${originalPath}`);
      window.history.pushState({}, '', originalPath);
      window.dispatchEvent(new PopStateEvent('popstate'));
    };
    
    // Функция для извлечения контента с retry логикой
    const tryExtractContent = async (attempt = 1) => {
      console.log(`📄 Attempting to extract content from ${path} (attempt ${attempt})`);
      
      try {
        // Проверяем, что мы действительно на нужной странице
        if (window.location.pathname !== path) {
          throw new Error(`Still not on target path. Current: ${window.location.pathname}, Target: ${path}`);
        }
        
        // Ждем немного дольше для надежности
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Проверяем наличие контента в main или body
        const mainElement = document.querySelector('main');
        if (!mainElement) {
          throw new Error('Main element not found, page may not be rendered yet');
        }
        
        const pageData = extractCurrentPageContent();
        console.log(`✅ Successfully extracted content from ${path}:`, {
          title: pageData.title,
          wordCount: pageData.wordCount,
          contentLength: pageData.content.length
        });
        
        returnToOriginal();
        cleanup();
        resolve(pageData);
        
      } catch (error) {
        console.log(`❌ Failed to extract content (attempt ${attempt}):`, error.message);
        
        if (attempt < 3 && !navigationCompleted) {
          // Повторная попытка
          setTimeout(() => tryExtractContent(attempt + 1), 200);
        } else {
          returnToOriginal();
          cleanup();
          reject(new Error(`Failed to extract content after ${attempt} attempts: ${error.message}`));
        }
      }
    };
    
    // Программно переходим на целевую страницу
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    
    // Ждем немного для навигации, затем пытаемся извлечь контент
    setTimeout(() => {
      if (!navigationCompleted) {
        tryExtractContent();
      }
    }, 500); // Увеличенное время ожидания
    
    // Общий таймаут
    timeoutId = setTimeout(() => {
      if (!navigationCompleted) {
        console.log(`⏰ Navigation timeout for ${path}`);
        returnToOriginal();
        cleanup();
        reject(new Error(`Navigation timeout for ${path}`));
      }
    }, 5000); // Увеличен до 5 секунд
  });
};

/**
 * Загружает контент всех SPA страниц приложения
 * @param {Function} onProgress - Callback для отслеживания прогресса
 * @returns {Promise<Object>} - Результаты загрузки
 */
export const loadAllSPAPages = async (onProgress = null) => {
  const spaPages = [
    { path: '/', name: 'Home' },
    { path: '/about', name: 'About' },
    { path: '/info', name: 'Info' },
    { path: '/description', name: 'Description' }
  ];
  
  const results = [];
  const errors = [];
  
  console.log(`🚀 Starting to load ${spaPages.length} SPA pages...`);
  
  for (let i = 0; i < spaPages.length; i++) {
    const page = spaPages[i];
    console.log(`📄 Processing page ${i + 1}/${spaPages.length}: ${page.name} (${page.path})`);
    
    try {
      if (onProgress) {
        onProgress({ 
          current: i + 1, 
          total: spaPages.length, 
          url: window.location.origin + page.path,
          status: 'fetching',
          pageName: page.name
        });
      }
      
      let pageData;
      
      if (window.location.pathname === page.path) {
        // Если уже на нужной странице, просто извлекаем контент
        console.log(`📍 Already on ${page.path}, extracting current content`);
        pageData = extractCurrentPageContent();
      } else {
        // Иначе переходим программно
        console.log(`🔄 Need to navigate to ${page.path}`);
        pageData = await extractPageContentWithNavigation(page.path);
      }
      
      // Обновляем данные для лучшей идентификации
      pageData.url = window.location.origin + page.path;
      pageData.title = `${page.name} Page - ${pageData.title}`;
      
      results.push(pageData);
      console.log(`✅ Successfully processed ${page.name}: ${pageData.wordCount} words`);
      
      if (onProgress) {
        onProgress({ 
          current: i + 1, 
          total: spaPages.length, 
          url: pageData.url,
          status: 'success',
          data: pageData,
          pageName: page.name
        });
      }
      
      // Пауза между переходами для стабильности
      if (i < spaPages.length - 1) { // Не ждем после последней страницы
        console.log(`⏳ Waiting 800ms before next page...`);
        await new Promise(resolve => setTimeout(resolve, 800));
      }
      
    } catch (error) {
      console.error(`❌ Failed to process ${page.name}:`, error);
      const errorInfo = { 
        url: window.location.origin + page.path, 
        error: error.message,
        pageName: page.name
      };
      errors.push(errorInfo);
      
      if (onProgress) {
        onProgress({ 
          current: i + 1, 
          total: spaPages.length, 
          url: window.location.origin + page.path,
          status: 'error',
          error: error.message,
          pageName: page.name
        });
      }
    }
  }
  
  console.log(`🏁 Finished loading SPA pages. Success: ${results.length}, Errors: ${errors.length}`);
  
  return { results, errors };
};

/**
 * Демо URL для тестирования
 */
export const DEMO_URLS = [
  'https://en.wikipedia.org/wiki/Artificial_intelligence',
  'https://en.wikipedia.org/wiki/Machine_learning',
  'https://en.wikipedia.org/wiki/Natural_language_processing',
  'https://react.dev/learn/thinking-in-react',
  'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction'
];