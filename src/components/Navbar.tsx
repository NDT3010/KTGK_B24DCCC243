// src/components/Navbar.tsx

import React, { useContext } from 'react';
import { RouterContext } from '../context/RouterContext';

const Navbar: React.FC = () => {
  const { currentPage, navigate } = useContext(RouterContext);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('list')}
            className="flex items-center space-x-2 hover:opacity-80 transition"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/>
            </svg>
            <span className="text-2xl font-bold">Blog Manager</span>
          </button>
          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate('list')}
              className={`hover:text-blue-200 transition font-medium ${
                currentPage === 'list' ? 'text-yellow-300 border-b-2 border-yellow-300 pb-1' : ''
              }`}
            >
              Trang chủ
            </button>
            <button
              onClick={() => navigate('create')}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition shadow-md"
            >
              + Viết bài mới
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
