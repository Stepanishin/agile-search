import React from 'react';

const Info = () => {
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
        📖 Information and FAQ
      </h1>
      
      <div style={{
        backgroundColor: '#e8f4f8',
        borderRadius: '10px',
        padding: '30px',
        marginBottom: '30px'
      }}>
        <h2 style={{ color: '#0066cc', marginTop: 0 }}>
          Frequently Asked Questions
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
            ❓ How does semantic search work?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Semantic search uses AI models to understand the meaning of text, 
            not just keyword matching. This allows finding relevant 
            information even when exact query words are not present in the text.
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
            🚀 Why does search work in the browser?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Thanks to WebAssembly and Transformers.js technology, we can run 
            AI models directly in the browser. This ensures data privacy and 
            independence from external servers.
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
            📱 Which browsers are supported?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            The application works in modern browsers with WebAssembly support:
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
            ⚡ Why is the first load slow?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            On first launch, the browser downloads the AI model (~25MB). This happens 
            only once, after which the model is cached. Subsequent launches 
            will be significantly faster.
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
            🔒 Are my data secure?
          </h3>
          <p style={{ margin: '0', color: '#666' }}>
            Absolutely! All data is processed locally in your browser. 
            No information is sent to external servers. Your privacy 
            is fully protected.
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
          💻 System Requirements
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <strong style={{ color: '#856404' }}>Minimum:</strong>
            <ul style={{ margin: '10px 0', paddingLeft: '20px', color: '#666' }}>
              <li>4GB RAM</li>
              <li>Modern browser</li>
              <li>Internet for model download</li>
            </ul>
          </div>
          <div>
            <strong style={{ color: '#856404' }}>Recommended:</strong>
            <ul style={{ margin: '10px 0', paddingLeft: '20px', color: '#666' }}>
              <li>8GB+ RAM</li>
              <li>Fast internet</li>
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
          🎯 Performance Tips
        </h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#155724' }}>
          <li>Close unnecessary browser tabs to free up memory</li>
          <li>Use a desktop computer for better performance</li>
          <li>Wait for full model loading before starting work</li>
          <li>Index a reasonable number of pages (no more than 50 at once)</li>
        </ul>
      </div>
    </div>
  );
};

export default Info;