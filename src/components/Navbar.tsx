import React from 'react';
import { Search } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="text-primary">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">DailyDeals</h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary">
                <Search className="w-5 h-5" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-2 border-none bg-slate-100 dark:bg-slate-800 rounded-lg leading-5 placeholder-slate-500 focus:ring-2 focus:ring-primary/50 sm:text-sm transition-all outline-none"
                placeholder="Search AliExpress deals..."
                type="text"
              />
            </div>
          </div>

          {/* Auth/Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden lg:flex items-center text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
              About
            </button>
            <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-bold tracking-wide transition-all shadow-lg shadow-primary/20">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
