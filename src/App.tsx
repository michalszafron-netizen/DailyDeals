import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { CategoryChips } from './components/CategoryChips';
import { HeroDeal } from './components/HeroDeal';
import { DealCard } from './components/DealCard';
import { Footer } from './components/Footer';
import { DEALS, FEATURED_DEAL } from './constants';
import { Category } from './types';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All Deals');

  const filteredDeals = useMemo(() => {
    if (activeCategory === 'All Deals') return DEALS;
    return DEALS.filter(deal => deal.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CategoryChips 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
        <HeroDeal deal={FEATURED_DEAL} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </AnimatePresence>
        </div>

        {filteredDeals.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 dark:text-slate-400 text-lg">No deals found in this category. Check back later!</p>
          </div>
        )}

        {filteredDeals.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-12 py-3 rounded-full text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
              Load More Deals
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
