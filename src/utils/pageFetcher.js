/**
 * Utilities for fetching and parsing web pages
 */

/**
 * CORS proxies to bypass browser limitations
 * Can use public proxies or your own
 */
const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
  'https://cors-anywhere.herokuapp.com/',
  'https://thingproxy.freeboard.io/fetch/'
];

/**
 * Extracts text content from HTML
 * @param {string} html - HTML content
 * @returns {string} - Cleaned text
 */
export const extractTextFromHTML = (html) => {
  // Create temporary DOM element
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  
  // Remove scripts, styles and other unnecessary elements
  const scriptsAndStyles = tempDiv.querySelectorAll('script, style, nav, header, footer, aside, .sidebar, .menu, .navigation');
  scriptsAndStyles.forEach(el => el.remove());
  
  // Extract main content
  let mainContent = tempDiv.querySelector('main, article, .content, .post, .entry');
  if (!mainContent) {
    mainContent = tempDiv.querySelector('body') || tempDiv;
  }
  
  // Get text and clean it
  let text = mainContent.textContent || mainContent.innerText || '';
  
  // Clean from extra spaces and line breaks
  text = text.replace(/\s+/g, ' ').trim();
  
  // Remove very short lines (probably garbage)
  const lines = text.split('\n').filter(line => line.trim().length > 10);
  
  return lines.join('\n');
};

/**
 * Extracts page title from HTML
 * @param {string} html - HTML content
 * @returns {string} - Page title
 */
export const extractTitleFromHTML = (html) => {
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleMatch) {
    return titleMatch[1].trim();
  }
  
  // Fallback: search for h1
  const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  if (h1Match) {
    return h1Match[1].replace(/<[^>]+>/g, '').trim();
  }
  
  return 'Untitled Page';
};

/**
 * Gets page HTML through CORS proxy
 * @param {string} url - Page URL
 * @param {number} proxyIndex - Proxy index to use
 * @returns {Promise<string>} - HTML content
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
    // Try next proxy
    return fetchPageWithProxy(url, proxyIndex + 1);
  }
};

/**
 * Tries to get page directly (without proxy)
 * @param {string} url - Page URL
 * @returns {Promise<string>} - HTML content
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
 * Gets and parses web page
 * @param {string} url - Page URL
 * @returns {Promise<Object>} - Object with page data
 */
export const fetchAndParsePage = async (url) => {
  try {
    // Normalize URL
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
    
    let html;
    let method = 'direct';
    
    try {
      // First try direct request
      html = await fetchPageDirect(normalizedUrl);
    } catch {
      console.log(`Direct fetch failed for ${normalizedUrl}, trying with proxy...`);
      // If direct request failed, use proxy
      html = await fetchPageWithProxy(normalizedUrl);
      method = 'proxy';
    }
    
    // Extract data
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
 * Gets multiple pages in parallel
 * @param {string[]} urls - Array of URLs
 * @param {Function} onProgress - Callback for progress tracking
 * @returns {Promise<Object[]>} - Array of page objects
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
      
      // Small delay between requests to avoid rate limiting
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
 * Extracts content of current browser page
 * @returns {Object} - Object with current page data
 */
export const extractCurrentPageContent = () => {
  try {
    // Create temporary container with copy of body
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = document.body.innerHTML;
    
    // Remove unnecessary elements from copy
    const tempElementsToRemove = tempContainer.querySelectorAll('nav, .navigation, header, footer, script, style');
    tempElementsToRemove.forEach(el => el.remove());
    
    // Look for main content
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
 * Temporarily navigates to page to extract content
 * @param {string} path - Path to page (e.g., '/about')
 * @returns {Promise<Object>} - Page data
 */
const extractPageContentWithNavigation = async (path) => {
  return new Promise((resolve, reject) => {
    const originalPath = window.location.pathname;
    console.log(`🔄 Temporarily navigating to ${path} to extract content`);
    
    let navigationCompleted = false;
    let timeoutId;
    
    const cleanup = () => {
      if (timeoutId) clearTimeout(timeoutId);
      navigationCompleted = true;
    };
    
    const returnToOriginal = () => {
      if (window.location.pathname !== originalPath) {
        console.log(`🔙 Returning to original path: ${originalPath}`);
        window.history.replaceState({}, '', originalPath);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    };
    
    // Function to extract content with retry logic
    const tryExtractContent = async (attempt = 1) => {
      console.log(`📄 Attempting to extract content from ${path} (attempt ${attempt})`);
      
      try {
        // Check that we're actually on the target page
        if (window.location.pathname !== path) {
          throw new Error(`Still not on target path. Current: ${window.location.pathname}, Target: ${path}`);
        }
        
        // Wait for React components to render
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Check for content in main or body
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
          // Retry attempt
          setTimeout(() => tryExtractContent(attempt + 1), 200);
        } else {
          returnToOriginal();
          cleanup();
          reject(new Error(`Failed to extract content after ${attempt} attempts: ${error.message}`));
        }
      }
    };
    
    // Programmatically navigate to target page
    window.history.replaceState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    
    // Wait for navigation, then try to extract content
    setTimeout(() => {
      if (!navigationCompleted) {
        tryExtractContent();
      }
    }, 200);
    
    // General timeout
    timeoutId = setTimeout(() => {
      if (!navigationCompleted) {
        console.log(`⏰ Navigation timeout for ${path}`);
        returnToOriginal();
        cleanup();
        reject(new Error(`Navigation timeout for ${path}`));
      }
    }, 3000);
  });
};

/**
 * Loads content of all SPA pages of the application
 * @param {Function} onProgress - Callback for progress tracking
 * @returns {Promise<Object>} - Loading results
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
        // If already on target page, just extract content
        console.log(`📍 Already on ${page.path}, extracting current content`);
        pageData = extractCurrentPageContent();
      } else {
        // Otherwise navigate programmatically
        console.log(`🔄 Need to navigate to ${page.path}`);
        pageData = await extractPageContentWithNavigation(page.path);
      }
      
      // Update data for better identification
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
      
      // Pause between navigations for stability
      if (i < spaPages.length - 1) { // Don't wait after last page
        console.log(`⏳ Waiting 800ms before next page...`);
        await new Promise(resolve => setTimeout(resolve, 800));
      }

      console.log('page', page);
      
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

  console.log('results', results);
  
  return { results, errors };
};

/**
 * Demo URLs for testing
 */
export const DEMO_URLS = [
  'https://en.wikipedia.org/wiki/Artificial_intelligence',
  'https://en.wikipedia.org/wiki/Machine_learning',
  'https://en.wikipedia.org/wiki/Natural_language_processing',
  'https://react.dev/learn/thinking-in-react',
  'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction'
];