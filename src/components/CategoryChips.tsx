import React from 'react';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

interface CategoryChipsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 pb-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-2 overflow-x-auto no-scrollbar py-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
              activeCategory === category
                ? 'bg-primary text-white'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-primary/10 hover:text-primary text-slate-600 dark:text-slate-400'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};
