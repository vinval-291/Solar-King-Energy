import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowUpRight, Award, Zap } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isBestSeller && (
          <span className="bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-widest">
            <Award className="w-3 h-3" /> Best Seller
          </span>
        )}
        {product.isRecommended && (
          <span className="bg-brand-navy text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-widest">
            <Zap className="w-3 h-3 text-brand-red" /> Recommended
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/20 transition-colors duration-500" />
        
        {/* Hover Actions */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500 flex gap-2">
          <Link 
            to={`/product/${product.id}`}
            className="flex-1 bg-white text-brand-navy p-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-brand-red hover:text-white transition-colors"
          >
            Details <ArrowUpRight className="w-3 h-3" />
          </Link>
          <button 
            onClick={() => addToCart(product)}
            className="bg-brand-red text-white p-3 rounded-xl hover:bg-brand-navy transition-colors shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">{product.category}</p>
        <h3 className="font-display font-bold text-lg text-brand-navy line-clamp-1 mb-2 leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-brand-navy">
            ₦{product.price.toLocaleString()}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="md:hidden p-2 bg-brand-light rounded-full text-brand-navy hover:text-brand-red"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
