import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, ShoppingCart, MessageSquare, ShieldCheck, 
  Truck, Zap, Info, ChevronRight, Star, Award
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import ProductCard from '../components/ProductCard';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, checkoutViaWhatsApp } = useCart();
  const [activeTab, setActiveTab] = useState<'specs' | 'description'>('specs');
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: 'none' });

  const product = PRODUCTS.find(p => p.id === id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.8)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-6">
        <h1 className="text-4xl font-display font-bold text-brand-navy">Product Not Found</h1>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
        <Link to="/shop" className="hover:text-brand-red flex items-center gap-1 transition-colors">
          <ArrowLeft className="w-3 h-3" /> Marketplace
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-brand-navy">{product.category}</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-300 truncate max-w-[150px]">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div 
            className="aspect-square rounded-[40px] overflow-hidden bg-gray-50 border border-gray-100 group relative cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-200" 
              style={zoomStyle.display === 'block' ? zoomStyle : {}}
              referrerPolicy="no-referrer"
            />
            {/* Visual Hint */}
            <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-sm p-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <Zap className="w-5 h-5 text-brand-red animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
             {[1,2,3].map(i => (
               <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-gray-100 hover:border-brand-red/50 transition-colors cursor-pointer">
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
               </div>
             ))}
          </div>
        </motion.div>

        {/* Right: Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <span className="bg-brand-red/10 text-brand-red text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                 {product.category}
               </span>
               {product.isBestSeller && (
                 <span className="bg-brand-navy text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-widest">
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Top Rated
                 </span>
               )}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-navy leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-6">
               <p className="text-3xl font-bold text-brand-navy">₦{product.price.toLocaleString()}</p>
               <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
               <span className="text-sm font-bold text-green-600 uppercase tracking-wider">In Stock</span>
            </div>
          </div>

          <p className="text-gray-500 leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <button 
              onClick={() => {
                addToCart(product);
                // Optionally show a notification
              }}
              className="flex-1 btn-secondary py-5 text-lg"
             >
               <ShoppingCart className="w-5 h-5" /> Add to Cart
             </button>
             <button 
              onClick={() => {
                addToCart(product);
                checkoutViaWhatsApp();
              }}
              className="flex-1 btn-primary py-5 text-lg"
             >
               <MessageSquare className="w-5 h-5" /> Order via WhatsApp
             </button>
          </div>

          {/* Features Strip */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
             {[
               { icon: <ShieldCheck className="text-brand-red w-5 h-5" />, label: "Warranty Guaranteed" },
               { icon: <Truck className="text-brand-red w-5 h-5" />, label: "Free Lagos Delivery" },
               { icon: <Award className="text-brand-red w-5 h-5" />, label: "Certified Grade A" }
             ].map((f, i) => (
               <div key={i} className="flex items-center gap-3">
                 <div className="bg-brand-red/5 p-2 rounded-lg">{f.icon}</div>
                 <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy">{f.label}</span>
               </div>
             ))}
          </div>

          {/* Tabs */}
          <div className="pt-8">
            <div className="flex border-b border-gray-100 gap-8">
              <button 
                onClick={() => setActiveTab('specs')}
                className={cn(
                  "pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-all relative",
                  activeTab === 'specs' ? "text-brand-red font-bold" : "text-gray-400"
                )}
              >
                Specifications
                {activeTab === 'specs' && <motion.div layoutId="tab-active" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-red" />}
              </button>
              <button 
                onClick={() => setActiveTab('description')}
                className={cn(
                  "pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-all relative",
                  activeTab === 'description' ? "text-brand-red font-bold" : "text-gray-400"
                )}
              >
                In-Depth Info
                {activeTab === 'description' && <motion.div layoutId="tab-active" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-red" />}
              </button>
            </div>
            
            <div className="py-8">
              {activeTab === 'specs' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specs ? Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between p-4 bg-gray-50 rounded-xl">
                      <span className="text-sm text-gray-400 font-medium">{key}</span>
                      <span className="text-sm text-brand-navy font-bold">{value}</span>
                    </div>
                  )) : (
                    <p className="text-sm text-gray-400 italic">No specific specs listed for this item.</p>
                  )}
                </div>
              ) : (
                <div className="space-y-4 text-gray-500 leading-relaxed">
                  <p>Our {product.name} is selected based on its performance in tropical climates like Nigeria. It handles high-temperature environments without significant efficiency loss.</p>
                  <p>Every purchase includes a technical guide and 24/7 priority support from our engineering team.</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <section className="max-w-7xl mx-auto px-4 mt-32">
        <h2 className="text-3xl font-display font-bold text-brand-navy mb-12">Related <span className="text-brand-red">Solutions</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
