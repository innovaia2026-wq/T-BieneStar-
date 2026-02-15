
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">Tú BieneStar</h1>
            <p className="text-xs text-emerald-600 font-medium tracking-wide uppercase">Bienestar Universitario</p>
          </div>
        </div>
        <nav className="hidden md:flex space-x-8">
          <span className="text-sm font-medium text-slate-600 hover:text-emerald-600 cursor-pointer transition-colors">Inicio</span>
          <span className="text-sm font-medium text-slate-600 hover:text-emerald-600 cursor-pointer transition-colors">Diagnóstico</span>
          <span className="text-sm font-medium text-slate-600 hover:text-emerald-600 cursor-pointer transition-colors">Educación</span>
        </nav>
      </div>
    </header>
  );
};

export default Header;
