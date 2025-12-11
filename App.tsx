import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Recommend } from './pages/Recommend';
import { UserRecommends } from './pages/UserRecommends';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-coffee-50 font-sans selection:bg-amber-200 selection:text-coffee-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop/:id" element={<ProductDetail />} />
            <Route path="/recommend" element={<Recommend />} />
            <Route path="/user-recommends" element={<UserRecommends />} />
          </Routes>
        </main>
        
        <footer className="bg-coffee-900 text-coffee-200 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="mb-2 text-sm">© 2025 台中咖啡廳指南. All rights reserved.</p>
            <p className="text-xs text-coffee-500">
              Powered by Google Sheets & Gemini AI
            </p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;