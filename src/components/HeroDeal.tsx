import React from 'react';
import { Deal } from '../types';
import { MoveRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroDealProps {
  deal: Deal;
}

export const HeroDeal: React.FC<HeroDealProps> = ({ deal }) => {
  return (
    <div className="mb-10">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Today's Flash Deals</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Verified deals updated every hour from top AliExpress sellers.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-primary font-bold text-sm cursor-pointer hover:underline group">
          View All <MoveRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row"
      >
        <div 
          className="w-full md:w-1/2 h-64 md:h-auto bg-center bg-cover" 
          style={{ backgroundImage: `url('${deal.image}')` }}
          role="img"
          aria-label={deal.title}
        ></div>
        <div className="p-8 flex flex-col justify-center gap-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary uppercase tracking-wider w-fit">
            {deal.tag || 'Featured Deal'}
          </span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
            {deal.title}
          </h3>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-primary">${deal.price.toFixed(2)}</span>
            <span className="text-lg text-slate-400 line-through font-medium">${deal.originalPrice.toFixed(2)}</span>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-md">
            Experience industry-leading noise cancellation and premium sound quality. Verified deal with global free shipping.
          </p>
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-bold tracking-wide transition-all shadow-lg shadow-primary/20 w-full sm:w-fit mt-2">
            Get Deal Now
          </button>
        </div>
      </motion.div>
    </div>
  );
};
