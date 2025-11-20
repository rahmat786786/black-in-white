import React from 'react';
import { Camera, Palette } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200 py-4 sticky top-0 z-50 bg-opacity-90 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Camera className="w-8 h-8 text-slate-800" />
            <Palette className="w-4 h-4 text-indigo-600 absolute -bottom-1 -right-1 bg-white rounded-full p-0.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">ChromaPast</h1>
            <p className="text-xs text-slate-500 hidden sm:block">AI Photo Colorizer</p>
          </div>
        </div>
        
        <nav>
           <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
            About
           </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;