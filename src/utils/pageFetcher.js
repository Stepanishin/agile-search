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
 * Демо URL для тестирования
 */
export const DEMO_URLS = [
  'https://en.wikipedia.org/wiki/Artificial_intelligence',
  'https://en.wikipedia.org/wiki/Machine_learning',
  'https://en.wikipedia.org/wiki/Natural_language_processing',
  'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  'https://react.dev/learn/thinking-in-react'
];