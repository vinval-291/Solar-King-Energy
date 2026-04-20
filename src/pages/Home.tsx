import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Sparkles, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter(p => p.isBestSeller || p.isRecommended).slice(0, 4);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-brand-navy">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/Y9n14Cc3/solar-king.png" 
            alt="Solar Sunset" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-[pulse_10s_infinite_alternate]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 bg-brand-red/20 text-brand-red px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-brand-red/30 backdrop-blur-sm">
                <Sparkles className="w-3 h-3" /> The Future is Solar
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[0.9] tracking-tighter">
                POWER YOUR <br />
                <span className="text-brand-red">WORLD</span> WITH <br />
                CLEAN ENERGY.
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg md:text-xl text-white/70 leading-relaxed font-light max-w-xl"
            >
              Solar King Energy provides professional solar solutions for homes and businesses. 
              Reliable power, significant savings, and a sustainable legacy.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <Link to="/shop" className="btn-primary w-full sm:w-auto px-10 py-5 text-lg shadow-[0_0_30px_rgba(211,47,47,0.4)]">
                Shop Solar Products <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-brand-navy w-full sm:w-auto px-10 py-5 text-lg backdrop-blur-sm">
                Get a Free Quote
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Stat Card */}
        <motion.div 
          initial={{ opacity: 0, rotate: 5, y: 100 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="hidden lg:block absolute bottom-20 right-20 bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl max-w-xs"
        >
          <div className="space-y-4 text-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-red rounded-lg">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold uppercase text-xs tracking-widest">Live Performance</h4>
            </div>
            <p className="text-3xl font-display font-bold tracking-tighter">98.4%</p>
            <p className="text-xs text-white/60">Average system efficiency across our 500+ residential installations in 2025.</p>
          </div>
        </motion.div>
      </section>

      {/* Services Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Residential Power",
              desc: "Complete energy independence for your family home. Never worry about blackouts again.",
              icon: <Zap className="w-8 h-8 text-brand-red" />,
              img: "https://i.postimg.cc/d09RY95r/solar-king-1.png"
            },
            {
              title: "Business Solutions",
              desc: "Reduce overhead costs and increase profitability with industrial-grade solar energy systems.",
              icon: <Shield className="w-8 h-8 text-brand-red" />,
              img: "https://i.postimg.cc/PxrWr87v/solar-king-3.png"
            },
            {
              title: "Future-Ready Kits",
              desc: "Scalable energy storage and generation packages designed to grow with your energy needs.",
              icon: <Sparkles className="w-8 h-8 text-brand-red" />,
              img: "https://i.postimg.cc/YSxNHxb5/solar-king-4.png"
            }
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative h-[450px] rounded-[40px] overflow-hidden shadow-lg border border-gray-100"
            >
              <img 
                src={service.img} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={service.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-10 space-y-4">
                <div className="bg-white/10 backdrop-blur-md w-16 h-16 rounded-2xl flex items-center justify-center border border-white/20">
                  {service.icon}
                </div>
                <h3 className="font-display font-bold text-2xl text-white uppercase tracking-tight">{service.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{service.desc}</p>
                <Link to="/services" className="inline-flex items-center text-brand-red font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
                  Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-brand-light py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-[10px]">E-Commerce Shop</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-navy tracking-tighter">
                PREMIUM SOLAR <br /> SOLUTIONS.
              </h2>
            </div>
            <Link to="/shop" className="btn-secondary">
              Explore All Products <ShoppingBag className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-brand-navy rounded-[40px] p-12 md:p-20 text-center space-y-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/20 rounded-full blur-[120px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/10 rounded-full blur-[120px] -ml-48 -mb-48" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
              READY TO SWITCH TO <span className="text-brand-red">SOLAR?</span>
            </h2>
            <p className="text-white/60 text-lg font-light">
              Join thousands of Nigerians who have already secured their energy future with Solar King Energy. 
              Free consultation, professional design, and long-term support.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-6">
              {[
                { label: "500+", sub: "Installations" },
                { label: "25Y+", sub: "Warranty" },
                { label: "100%", sub: "Reliability" }
              ].map((stat, i) => (
                <div key={i} className="text-center px-8 border-x border-white/10 first:border-l-0 last:border-r-0">
                  <p className="text-3xl font-display font-bold text-white">{stat.label}</p>
                  <p className="text-xs text-brand-red font-bold uppercase tracking-widest mt-1">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
