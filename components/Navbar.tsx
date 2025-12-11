import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-coffee-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center text-white font-serif italic group-hover:bg-amber-600 transition-colors">
              T
            </div>
            <span className="text-lg font-bold text-coffee-900 tracking-wide">
              Taichung<span className="text-amber-700">Cafe</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link 
              to="/user-recommends"
              className="hidden sm:flex items-center gap-1 text-coffee-700 hover:text-amber-700 font-medium px-4 py-2 rounded-full border border-coffee-200 hover:border-amber-500 transition-all text-sm"
            >
              <span>💖</span> 網友口袋名單
            </Link>

            <Link 
              to="/recommend"
              className="bg-coffee-800 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-amber-700 active:scale-95 transition-all shadow-sm flex items-center gap-2"
            >
              <span>✍️</span> 我要推薦
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};