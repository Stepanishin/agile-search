import React from 'react';

const About = () => {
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
        🤖 About Our Project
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
          This is an innovative semantic search solution that works 
          entirely in the user's browser without sending data to external servers.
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
            🚀 Key Features
          </h3>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>Fully client-side solution - no servers needed</li>
            <li>AI-powered search using Transformers.js</li>
            <li>Semantic search by meaning, not just keywords</li>
            <li>Automatic indexing of real web pages</li>
            <li>Support for multiple data sources</li>
          </ul>
        </div>

        <div style={{
          backgroundColor: '#fff3cd',
          borderLeft: '4px solid #ffc107',
          padding: '20px',
          borderRadius: '5px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#856404' }}>
            ⚡ Technology Stack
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
            🎯 Applications
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
            <div>
              <strong>📚 For Education:</strong>
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                Search through educational materials, documentation, scientific articles
              </p>
            </div>
            <div>
              <strong>💼 For Business:</strong>
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                Search through corporate documents, knowledge bases, FAQs
              </p>
            </div>
            <div>
              <strong>🌐 For Websites:</strong>
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                Smart search through website content without server setup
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
          🔒 Privacy and Security
        </h3>
        <p style={{ margin: '0', fontSize: '16px', color: '#0c5460' }}>
          All computations happen locally in your browser. 
          Your data never leaves your device!
        </p>
      </div>
    </div>
  );
};

export default About;