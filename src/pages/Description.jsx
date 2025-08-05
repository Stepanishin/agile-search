import React from 'react';

const Description = () => {
  return (
    <div style={{ 
      maxWidth: '100%', 
      margin: '0 auto', 
      padding: '40px 20px', 
      fontFamily: 'Arial, sans-serif',
      lineHeight: '1.6'
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        color: '#333', 
        marginBottom: '30px',
        fontSize: '2.5rem'
      }}>
        📋 Detailed Description
      </h1>
      
      <div style={{
        backgroundColor: '#e3f2fd',
        borderRadius: '10px',
        padding: '30px',
        marginBottom: '30px'
      }}>
        <h2 style={{ color: '#1565c0', marginTop: 0 }}>
          Technical Project Architecture
        </h2>
        <p style={{ fontSize: '18px', marginBottom: '20px' }}>
          Detailed description of components, algorithms and working principles 
          of the semantic search system.
        </p>
      </div>

      {/* Architecture Overview */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#1976d2', borderBottom: '2px solid #1976d2', paddingBottom: '10px' }}>
          🏗️ System Architecture
        </h3>
        
        <div style={{
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>Frontend (React)</h4>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#666' }}>
            <li><strong>BrowserSearch:</strong> Main search component</li>
            <li><strong>URLInput:</strong> Web page loading interface</li>
            <li><strong>ModelStatus:</strong> AI model loading status</li>
            <li><strong>SearchInput:</strong> Search query input field</li>
            <li><strong>SearchResults:</strong> Results display</li>
          </ul>
        </div>

        <div style={{
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>AI/ML Backend (Browser)</h4>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#666' }}>
            <li><strong>Transformers.js:</strong> Running models in browser</li>
            <li><strong>WebAssembly:</strong> High-performance computations</li>
            <li><strong>Embeddings:</strong> Vector text representations</li>
            <li><strong>Cosine Similarity:</strong> Similarity metric</li>
          </ul>
        </div>
      </div>

      {/* Algorithm Description */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#1976d2', borderBottom: '2px solid #1976d2', paddingBottom: '10px' }}>
          🧮 Algorithm Workflow
        </h3>
        
        <div style={{
          display: 'grid',
          gap: '15px'
        }}>
          <div style={{
            backgroundColor: '#e8f5e8',
            borderLeft: '4px solid #4caf50',
            padding: '15px',
            borderRadius: '5px'
          }}>
            <strong style={{ color: '#2e7d32' }}>Step 1: Initialization</strong>
            <p style={{ margin: '10px 0 0 0', color: '#333' }}>
              Loading AI model (Sentence Transformers) via CDN with fallback mechanism.
              Model is cached in browser for subsequent use.
            </p>
          </div>

          <div style={{
            backgroundColor: '#fff3e0',
            borderLeft: '4px solid #ff9800',
            padding: '15px',
            borderRadius: '5px'
          }}>
            <strong style={{ color: '#ef6c00' }}>Step 2: Indexing</strong>
            <p style={{ margin: '10px 0 0 0', color: '#333' }}>
              Loading web pages, extracting text, splitting into chunks 
              and creating vector representations (embeddings) for each fragment.
            </p>
          </div>

          <div style={{
            backgroundColor: '#f3e5f5',
            borderLeft: '4px solid #9c27b0',
            padding: '15px',
            borderRadius: '5px'
          }}>
            <strong style={{ color: '#7b1fa2' }}>Step 3: Search</strong>
            <p style={{ margin: '10px 0 0 0', color: '#333' }}>
              Creating embedding for search query, calculating cosine similarity 
              with all indexed chunks and ranking results.
            </p>
          </div>

          <div style={{
            backgroundColor: '#e1f5fe',
            borderLeft: '4px solid #03a9f4',
            padding: '15px',
            borderRadius: '5px'
          }}>
            <strong style={{ color: '#0277bd' }}>Step 4: Presentation</strong>
            <p style={{ margin: '10px 0 0 0', color: '#333' }}>
              Grouping results by pages, highlighting relevant fragments 
              and displaying with key term highlighting.
            </p>
          </div>
        </div>
      </div>

      {/* Technical Details */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#1976d2', borderBottom: '2px solid #1976d2', paddingBottom: '10px' }}>
          ⚙️ Технические детали
        </h3>
        
        <div style={{
          backgroundColor: '#fafafa',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '20px'
        }}>
          <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>Обработка текста</h4>
          <ul style={{ margin: '0 0 20px 0', paddingLeft: '20px', color: '#666' }}>
            <li>Извлечение основного контента из HTML</li>
            <li>Удаление навигации, реклamy и служебных элементов</li>
            <li>Разбиение на смысловые блоки (chunks) по 300-500 слов</li>
            <li>Очистка от лишних пробелов и форматирования</li>
          </ul>

          <h4 style={{ margin: '20px 0 15px 0', color: '#333' }}>AI модель</h4>
          <ul style={{ margin: '0 0 20px 0', paddingLeft: '20px', color: '#666' }}>
            <li>Используется модель all-MiniLM-L6-v2</li>
            <li>Размер модели: ~25MB</li>
            <li>Выходная размерность: 384 измерения</li>
            <li>Поддержка многих языков, включая русский</li>
          </ul>

          <h4 style={{ margin: '20px 0 15px 0', color: '#333' }}>Поиск и ранжирование</h4>
          <ul style={{ margin: '0', paddingLeft: '20px', color: '#666' }}>
            <li>Cosine similarity для определения релевантности</li>
            <li>Порог релевантности: 0.3</li>
            <li>Максимум 10 результатов на страницу</li>
            <li>Группировка по источникам данных</li>
          </ul>
        </div>
      </div>

      {/* Performance Metrics */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#1976d2', borderBottom: '2px solid #1976d2', paddingBottom: '10px' }}>
          📊 Показатели производительности
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div style={{
            backgroundColor: '#e8f5e8',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', color: '#4caf50' }}>⚡</div>
            <h4 style={{ margin: '10px 0 5px 0', color: '#2e7d32' }}>Поиск</h4>
            <p style={{ margin: 0, color: '#666' }}>~200-500ms<br/>на запрос</p>
          </div>

          <div style={{
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', color: '#ff9800' }}>📚</div>
            <h4 style={{ margin: '10px 0 5px 0', color: '#ef6c00' }}>Индексация</h4>
            <p style={{ margin: 0, color: '#666' }}>~2-5s<br/>на страницу</p>
          </div>

          <div style={{
            backgroundColor: '#f3e5f5',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', color: '#9c27b0' }}>💾</div>
            <h4 style={{ margin: '10px 0 5px 0', color: '#7b1fa2' }}>Память</h4>
            <p style={{ margin: 0, color: '#666' }}>~100-500MB<br/>RAM usage</p>
          </div>
        </div>
      </div>

      {/* Limitations */}
      <div style={{
        backgroundColor: '#fff3cd',
        border: '1px solid #ffeaa7',
        borderRadius: '10px',
        padding: '25px'
      }}>
        <h3 style={{ margin: '0 0 20px 0', color: '#856404' }}>
          ⚠️ Ограничения системы
        </h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#856404' }}>
          <li>Требуется современный браузер с поддержкой WebAssembly</li>
          <li>Потребление памяти увеличивается с количеством индексированных страниц</li>
          <li>CORS ограничения могут блокировать некоторые сайты</li>
          <li>Первая загрузка требует скачивания AI модели (~25MB)</li>
          <li>Производительность зависит от мощности устройства</li>
        </ul>
      </div>
    </div>
  );
};

export default Description;