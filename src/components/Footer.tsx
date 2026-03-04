import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="text-primary/60">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <span className="text-slate-400 font-bold text-sm tracking-widest uppercase">DailyDeals Dashboard</span>
          </div>
          
          <div className="flex gap-8 text-xs font-medium text-slate-500 uppercase tracking-widest">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-primary transition-colors" href="#">Affiliate Disclosure</a>
            <a className="hover:text-primary transition-colors" href="#">Contact</a>
          </div>
          
          <div className="text-slate-400 text-xs">
            © 2024 DailyDeals. All prices subject to change.
          </div>
        </div>
      </div>
    </footer>
  );
};
