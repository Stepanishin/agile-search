import React from 'react';

const Info = () => {
  return (
    <div style={{ 
      maxWidth: '800px', 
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
        📖 Информация и FAQ
      </h1>
      
      <div style={{
        backgroundColor: '#e8f4f8',
        borderRadius: '10px',
        padding: '30px',
        marginBottom: '30px'
      }}>
        <h2 style={{ color: '#0066cc', marginTop: 0 }}>
          Часто задаваемые вопросы
        </h2>
      </div>

      <div style={{ marginBottom: '40px' }}>
        {/* FAQ Item 1 */}
        <div style={{
          backgroundColor: '#f9f9f9',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>
            ❓ Как работает семантический поиск?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Семантический поиск использует AI модели для понимания смысла текста, 
            а не просто сопоставления ключевых слов. Это позволяет находить релевантную 
            информацию даже если точные слова из запроса отсутствуют в тексте.
          </p>
        </div>

        {/* FAQ Item 2 */}
        <div style={{
          backgroundColor: '#f9f9f9',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>
            🚀 Почему поиск работает в браузере?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Благодаря технологии WebAssembly и Transformers.js мы можем запускать 
            AI модели прямо в браузере. Это обеспечивает приватность данных и 
            независимость от внешних серверов.
          </p>
        </div>

        {/* FAQ Item 3 */}
        <div style={{
          backgroundColor: '#f9f9f9',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>
            📱 Какие браузеры поддерживаются?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Приложение работает в современных браузерах с поддержкой WebAssembly:
          </p>
          <ul style={{ marginTop: '10px', paddingLeft: '20px', color: '#666' }}>
            <li>Chrome 57+ ✅</li>
            <li>Firefox 52+ ✅</li>
            <li>Safari 11+ ✅</li>
            <li>Edge 16+ ✅</li>
          </ul>
        </div>

        {/* FAQ Item 4 */}
        <div style={{
          backgroundColor: '#f9f9f9',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>
            ⚡ Почему первая загрузка медленная?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            При первом запуске браузер загружает AI модель (~25MB). Это происходит 
            только один раз, после чего модель кешируется. Последующие запуски 
            будут значительно быстрее.
          </p>
        </div>

        {/* FAQ Item 5 */}
        <div style={{
          backgroundColor: '#f9f9f9',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>
            🔒 Безопасны ли мои данные?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Абсолютно! Все данные обрабатываются локально в вашем браузере. 
            Никакая информация не отправляется на внешние серверы. Ваша приватность 
            полностью защищена.
          </p>
        </div>
      </div>

      {/* Technical Requirements */}
      <div style={{
        backgroundColor: '#fff3cd',
        border: '1px solid #ffeaa7',
        borderRadius: '10px',
        padding: '25px',
        marginBottom: '30px'
      }}>
        <h3 style={{ margin: '0 0 20px 0', color: '#856404' }}>
          💻 Системные требования
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <strong style={{ color: '#856404' }}>Минимальные:</strong>
            <ul style={{ margin: '10px 0', paddingLeft: '20px', color: '#666' }}>
              <li>4GB RAM</li>
              <li>Современный браузер</li>
              <li>Интернет для загрузки модели</li>
            </ul>
          </div>
          <div>
            <strong style={{ color: '#856404' }}>Рекомендуемые:</strong>
            <ul style={{ margin: '10px 0', paddingLeft: '20px', color: '#666' }}>
              <li>8GB+ RAM</li>
              <li>Быстрый интернет</li>
              <li>Desktop/Laptop</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Performance Tips */}
      <div style={{
        backgroundColor: '#d4edda',
        border: '1px solid #c3e6cb',
        borderRadius: '10px',
        padding: '25px'
      }}>
        <h3 style={{ margin: '0 0 20px 0', color: '#155724' }}>
          🎯 Советы по производительности
        </h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#155724' }}>
          <li>Закройте ненужные вкладки браузера для освобождения памяти</li>
          <li>Используйте настольный компьютер для лучшей производительности</li>
          <li>Дождитесь полной загрузки модели перед началом работы</li>
          <li>Индексируйте разумное количество страниц (не более 50 одновременно)</li>
        </ul>
      </div>
    </div>
  );
};

export default Info;