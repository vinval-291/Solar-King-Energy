import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronDown, PackageCheck } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Category } from '../types';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES: Category[] = [
  'Solar Panels',
  'Inverters',
  'Batteries',
  'Complete Solar Kits',
  'Installation Packages'
];

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as Category | null;
  
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>(initialCategory || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'newest'>('newest');

  // Technical Feature Filters
  const [minWattage, setMinWattage] = useState<number>(0);
  const [minEfficiency, setMinEfficiency] = useState<number>(0);
  const [minWarranty, setMinWarranty] = useState<number>(0);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);

  useEffect(() => {
    const category = searchParams.get('category') as Category | null;
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  const toggleMaterial = (material: string) => {
    setSelectedMaterials(prev => 
      prev.includes(material) ? prev.filter(m => m !== material) : [...prev, material]
    );
  };

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Technical Spec Filtering
    const matchesWattage = !minWattage || (product.wattage !== undefined && product.wattage >= minWattage);
    const matchesEfficiency = !minEfficiency || (product.efficiency !== undefined && product.efficiency >= minEfficiency);
    const matchesWarranty = !minWarranty || (product.warranty !== undefined && product.warranty >= minWarranty);
    const matchesMaterial = selectedMaterials.length === 0 || (product.material && selectedMaterials.includes(product.material));

    return matchesCategory && matchesSearch && matchesWattage && matchesEfficiency && matchesWarranty && matchesMaterial;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMinWattage(0);
    setMinEfficiency(0);
    setMinWarranty(0);
    setSelectedMaterials([]);
    setSearchParams({});
  };

  return (
    <div className="bg-brand-light min-h-screen pb-24">
      {/* Header */}
      <section className="bg-brand-navy pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white uppercase tracking-tighter"
          >
            Solar <span className="text-brand-red underline decoration-brand-red/30 underline-offset-8">Marketplace</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Browse our curated selection of top-tier solar equipment. 
            All products are tested for the Nigerian climate and come with long-term warranties.
          </p>
        </div>
      </section>

      {/* Toolbox */}
      <section className="sticky top-20 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-brand-red/20 transition-all"
              />
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <button 
                onClick={clearFilters}
                className="text-xs font-bold text-gray-400 hover:text-brand-red transition-colors whitespace-nowrap"
              >
                Clear Filters
              </button>
              {/* Sort Dropdown */}
              <div className="relative group w-full md:w-48">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full appearance-none bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-semibold text-brand-navy cursor-pointer focus:ring-2 focus:ring-brand-red/20"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 space-y-10">
          {/* Categories */}
          <div>
            <h3 className="flex items-center gap-2 font-display font-bold text-sm uppercase tracking-widest mb-6">
              <SlidersHorizontal className="w-4 h-4 text-brand-red" /> Categories
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchParams({});
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  selectedCategory === 'All' 
                    ? 'bg-brand-red text-white shadow-lg' 
                    : 'bg-white text-gray-500 hover:bg-gray-50'
                }`}
              >
                All Products
              </button>
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setSearchParams({ category });
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedCategory === category 
                      ? 'bg-brand-red text-white shadow-lg' 
                      : 'bg-white text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Technical Specs Filters */}
          <div className="space-y-8 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-brand-navy border-b border-gray-100 pb-4">
              Technical Specs
            </h3>

            {/* Wattage Filter */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase font-bold text-gray-400">Min Wattage</label>
                <span className="text-xs font-bold text-brand-navy">{minWattage}W+</span>
              </div>
              <input 
                type="range" min="0" max="600" step="25"
                value={minWattage} onChange={(e) => setMinWattage(parseInt(e.target.value))}
                className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-red"
              />
            </div>

            {/* Efficiency Filter */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase font-bold text-gray-400">Min Efficiency</label>
                <span className="text-xs font-bold text-brand-navy">{minEfficiency}%+</span>
              </div>
              <input 
                type="range" min="0" max="25" step="0.5"
                value={minEfficiency} onChange={(e) => setMinEfficiency(parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-red"
              />
            </div>

            {/* Warranty Filter */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase font-bold text-gray-400">Min Warranty</label>
                <span className="text-xs font-bold text-brand-navy">{minWarranty} Years+</span>
              </div>
              <input 
                type="range" min="0" max="25" step="1"
                value={minWarranty} onChange={(e) => setMinWarranty(parseInt(e.target.value))}
                className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-red"
              />
            </div>

            {/* Material Filter */}
            <div className="space-y-4">
              <label className="text-[10px] uppercase font-bold text-gray-400">Panel Material</label>
              <div className="flex flex-wrap gap-2">
                {['Monocrystalline', 'Polycrystalline', 'Thin Film'].map(mat => (
                  <button
                    key={mat}
                    onClick={() => toggleMaterial(mat)}
                    className={`text-[10px] px-3 py-1.5 rounded-lg font-bold transition-all border ${
                      selectedMaterials.includes(mat)
                        ? 'bg-brand-navy text-white border-brand-navy'
                        : 'bg-transparent text-gray-400 border-gray-200 hover:border-brand-navy/30'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 bg-brand-navy rounded-3xl text-white space-y-4">
            <h4 className="font-display font-bold text-sm uppercase">Need Help?</h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Not sure what you need? Our engineers can design a custom system for your specific energy requirements.
            </p>
            <button className="text-brand-red font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
              Get Free Consultation →
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-96 flex flex-col items-center justify-center text-center p-12 bg-white rounded-[40px] border border-dashed border-gray-200"
              >
                <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-6">
                  <PackageCheck className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-2">No products found</h3>
                <p className="text-gray-400">Try adjusting your filters or search terms.</p>
                <button 
                  onClick={clearFilters}
                  className="mt-6 text-brand-red font-bold uppercase tracking-widest text-xs hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Shop;
