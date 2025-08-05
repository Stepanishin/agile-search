import React from 'react';

const About = () => {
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
        🤖 О нашем проекте
      </h1>
      
      <div style={{
        backgroundColor: '#f8f9fa',
        borderRadius: '10px',
        padding: '30px',
        marginBottom: '30px'
      }}>
        <h2 style={{ color: '#007bff', marginTop: 0 }}>
          Browser-Based Semantic Search
        </h2>
        <p style={{ fontSize: '18px', marginBottom: '20px' }}>
          Это инновационное решение для семантического поиска, которое работает 
          полностью в браузере пользователя без отправки данных на внешние серверы.
        </p>
      </div>

      <div style={{ display: 'grid', gap: '20px', marginBottom: '40px' }}>
        <div style={{
          backgroundColor: '#e8f5e8',
          borderLeft: '4px solid #28a745',
          padding: '20px',
          borderRadius: '5px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#28a745' }}>
            🚀 Ключевые особенности
          </h3>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>Полностью клиентское решение - никаких серверов</li>
            <li>AI-powered поиск с использованием Transformers.js</li>
            <li>Семантический поиск по смыслу, а не по ключевым словам</li>
            <li>Автоматическая индексация реальных веб-страниц</li>
            <li>Поддержка множественных источников данных</li>
          </ul>
        </div>

        <div style={{
          backgroundColor: '#fff3cd',
          borderLeft: '4px solid #ffc107',
          padding: '20px',
          borderRadius: '5px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#856404' }}>
            ⚡ Технологический стек
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            <div>
              <strong>Frontend:</strong>
              <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
                <li>React 18</li>
                <li>Vite</li>
                <li>React Router</li>
              </ul>
            </div>
            <div>
              <strong>AI/ML:</strong>
              <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
                <li>Transformers.js</li>
                <li>WebAssembly</li>
                <li>Sentence Transformers</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#f8d7da',
          borderLeft: '4px solid #dc3545',
          padding: '20px',
          borderRadius: '5px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#721c24' }}>
            🎯 Применение
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
            <div>
              <strong>📚 Для образования:</strong>
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                Поиск по учебным материалам, документации, научным статьям
              </p>
            </div>
            <div>
              <strong>💼 Для бизнеса:</strong>
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                Поиск по корпоративным документам, базам знаний, FAQ
              </p>
            </div>
            <div>
              <strong>🌐 Для веб-сайтов:</strong>
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                Умный поиск по контенту сайта без настройки сервера
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: '#d1ecf1',
        border: '1px solid #bee5eb',
        borderRadius: '10px',
        padding: '25px',
        textAlign: 'center'
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#0c5460' }}>
          🔒 Приватность и безопасность
        </h3>
        <p style={{ margin: '0', fontSize: '16px', color: '#0c5460' }}>
          Все вычисления происходят локально в вашем браузере. 
          Ваши данные никогда не покидают ваше устройство!
        </p>
      </div>
    </div>
  );
};

export default About;