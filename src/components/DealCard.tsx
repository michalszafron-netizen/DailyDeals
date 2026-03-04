import React from 'react';
import { Deal } from '../types';
import { Heart, Verified, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface DealCardProps {
  deal: Deal;
}

export const DealCard: React.FC<DealCardProps> = ({ deal }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        {deal.isFlashSale && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-primary text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-sm">Flash Sale</span>
          </div>
        )}
        {deal.tag && !deal.isFlashSale && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-sm">{deal.tag}</span>
          </div>
        )}
        {deal.isHot && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-primary text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-sm">Hot</span>
          </div>
        )}
        
        <div className="absolute top-3 right-3 z-10">
          <button className="bg-white/80 backdrop-blur hover:bg-white text-slate-600 p-1.5 rounded-full transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        
        <div 
          className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-110" 
          style={{ backgroundImage: `url('${deal.image}')` }}
          referrerPolicy="no-referrer"
        ></div>
      </div>

      <div className="p-4 flex flex-col grow">
        <div className="flex flex-col gap-1 mb-4">
          <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 line-clamp-2 leading-snug h-10">
            {deal.title}
          </h4>
          <div className="flex items-center gap-1">
            <span className="text-lg font-black text-primary">${deal.price.toFixed(2)}</span>
            <span className="text-xs text-slate-400 line-through">${deal.originalPrice.toFixed(2)}</span>
          </div>
          
          {deal.isVerified && (
            <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              <Verified className="w-3 h-3" /> Verified Deal
            </div>
          )}
          
          {deal.isLimitedStock && (
            <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-amber-500 uppercase tracking-widest">
              <Zap className="w-3 h-3 fill-amber-500" /> Limited Stock
            </div>
          )}

          {deal.isEndingSoon && (
            <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-amber-500 uppercase tracking-widest">
              <Zap className="w-3 h-3 fill-amber-500" /> Ending Soon
            </div>
          )}
        </div>
        
        <button className="mt-auto w-full bg-slate-900 dark:bg-primary/80 group-hover:bg-primary text-white py-2 rounded-lg text-sm font-bold transition-colors">
          Get Deal
        </button>
      </div>
    </motion.div>
  );
};
