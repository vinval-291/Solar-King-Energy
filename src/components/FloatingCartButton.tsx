import React from 'react';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'motion/react';

const FloatingCartButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const { totalItems, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClick}
          className="fixed bottom-24 right-8 z-[55] flex items-center gap-4 bg-brand-navy text-white px-6 py-4 rounded-[30px] shadow-2xl border border-white/10 group overflow-hidden"
        >
          {/* Background Highlight */}
          <div className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-0" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-brand-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-brand-navy">
                {totalItems}
              </span>
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-bold text-white/50 group-hover:text-white/80 transition-colors tracking-widest">View Your Cart</p>
              <p className="text-sm font-bold">₦{totalPrice.toLocaleString()}</p>
            </div>
            <div className="ml-2 p-1 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default FloatingCartButton;
