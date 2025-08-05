import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import BrowserSearch from './components/BrowserSearch';
import { About, Info, Description } from './pages';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App w-full">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<BrowserSearch />} />
            <Route path="/about" element={<About />} />
            <Route path="/info" element={<Info />} />
            <Route path="/description" element={<Description />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
