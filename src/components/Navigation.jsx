import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '🔍 Search', icon: '🔍' },
    { path: '/about', label: '🤖 About', icon: '🤖' },
    { path: '/info', label: '📖 Info', icon: '📖' },
    { path: '/description', label: '📋 Description', icon: '📋' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={{
      backgroundColor: '#fff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      borderBottom: '1px solid #e0e0e0',
      marginBottom: '0'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px'
        }}>
          {/* Logo */}
          <Link 
            to="/" 
            style={{
              textDecoration: 'none',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#007bff',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            🚀 AI Search
          </Link>

          {/* Navigation Links */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0'
          }}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  textDecoration: 'none',
                  padding: '12px 20px',
                  borderRadius: '25px',
                  margin: '0 5px',
                  fontSize: '14px',
                  fontWeight: '500',
                  color: isActive(item.path) ? '#fff' : '#666',
                  backgroundColor: isActive(item.path) ? '#007bff' : 'transparent',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: isActive(item.path) ? 'none' : '1px solid transparent'
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.path)) {
                    e.target.style.backgroundColor = '#f8f9fa';
                    e.target.style.color = '#007bff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.path)) {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#666';
                  }
                }}
              >
                <span style={{ fontSize: '16px' }}>{item.icon}</span>
                <span className="nav-label">{item.label.split(' ')[1] || item.label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile menu indicator (for future mobile implementation) */}
          <div style={{
            display: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: '#666'
          }}>
            ☰
          </div>
        </div>
      </div>

      {/* Mobile responsive styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .nav-label {
            display: none;
          }
        }
        
        @media (max-width: 480px) {
          nav > div > div {
            justify-content: center !important;
          }
          
          nav > div > div > a:first-child {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;