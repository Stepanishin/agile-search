// Утилиты для поиска и обработки текста

/**
 * Разбивает текст на чанки по предложениям
 * @param {string} text - Исходный текст
 * @param {number} maxLength - Максимальная длина чанка
 * @returns {string[]} - Массив чанков
 */
export const splitIntoChunks = (text, maxLength = 300) => {
  const sentences = text.split(/[.!?]+\s+/);
  const chunks = [];
  let currentChunk = '';
  
  for (const sentence of sentences) {
    if (currentChunk.length + sentence.length > maxLength) {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = sentence;
    } else {
      currentChunk += (currentChunk ? ' ' : '') + sentence;
    }
  }
  
  if (currentChunk) chunks.push(currentChunk.trim());
  
  const filteredChunks = chunks.filter(chunk => chunk.length > 30);
  
  // Debug: показываем чанки которые содержат "working principles"
  filteredChunks.forEach((chunk, i) => {
    if (chunk.toLowerCase().includes('working principles')) {
      console.log(`📝 Found "working principles" in chunk ${i + 1}:`, chunk.substring(0, 150) + '...');
    }
  });
  
  return filteredChunks;
};

/**
 * Вычисляет косинусное сходство между двумя векторами
 * @param {number[]} a - Первый вектор
 * @param {number[]} b - Второй вектор
 * @returns {number} - Косинусное сходство
 */
export const cosineSimilarity = (a, b) => {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const normB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dotProduct / (normA * normB);
};

/**
 * Подсвечивает слова запроса в тексте
 * @param {string} text - Исходный текст
 * @param {string} query - Поисковый запрос
 * @returns {string} - Текст с подсветкой
 */
export const highlightQuery = (text, query) => {
  if (!query) return text;
  
  const words = query.toLowerCase().split(/\s+/);
  let highlightedText = text;
  
  words.forEach(word => {
    const regex = new RegExp(`(${word})`, 'gi');
    highlightedText = highlightedText.replace(
      regex, 
      '<mark style="background-color: #ffeb3b; padding: 1px 2px;">$1</mark>'
    );
  });
  
  return highlightedText;
};

/**
 * Группирует результаты поиска по страницам
 * @param {Array} results - Массив результатов с similarity
 * @param {number} threshold - Порог similarity для фильтрации
 * @param {number} maxResults - Максимальное количество результатов
 * @returns {Array} - Сгруппированные результаты
 */
export const groupResultsByPage = (results, threshold = 0.05, maxResults = 8) => {
  // Debug: показываем все similarity scores
  console.log('🔍 Search results with similarity scores:');
  results.forEach((item, i) => {
    if (i < 5) { // Показываем топ 5
      console.log(`${i + 1}. ${item.similarity.toFixed(3)} - "${item.text.substring(0, 100)}..."`);
    }
  });
  
  // Фильтруем и сортируем результаты
  const topResults = results
    .filter(item => item.similarity > threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, maxResults);
  
  console.log(`📊 Found ${topResults.length} results above threshold ${threshold}`);
  
  // Группируем по страницам
  const groupedResults = {};
  topResults.forEach(result => {
    if (!groupedResults[result.url]) {
      groupedResults[result.url] = {
        url: result.url,
        title: result.title,
        chunks: [],
        maxSimilarity: result.similarity
      };
    }
    groupedResults[result.url].chunks.push({
      text: result.text,
      similarity: result.similarity
    });
    // Обновляем максимальную similarity для страницы
    if (result.similarity > groupedResults[result.url].maxSimilarity) {
      groupedResults[result.url].maxSimilarity = result.similarity;
    }
  });
  
  // Конвертируем в массив и сортируем страницы по релевантности
  return Object.values(groupedResults)
    .sort((a, b) => b.maxSimilarity - a.maxSimilarity);
};