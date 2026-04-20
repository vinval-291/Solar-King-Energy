import React from 'react';
import { ShieldCheck, Users, Target, History, Globe, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-24 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px]"
          >
            Since 2018
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-display font-bold text-white tracking-tighter"
          >
            THE <span className="text-brand-red underline decoration-brand-red/30 underline-offset-8">KING</span> OF SOLAR.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/60 text-lg md:text-xl font-light leading-relaxed"
          >
            Solar King Energy Ltd is leading Nigeria's transition to renewable energy. 
            We don't just sell components; we build sustainable power legacies.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-[50px] overflow-hidden">
            <img src="https://i.postimg.cc/pdBQHBsm/solar-king-5.png" className="w-full h-full object-cover" alt="Solar Team" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-brand-red text-white p-12 rounded-[40px] shadow-2xl hidden md:block">
            <p className="text-4xl font-display font-bold">7+</p>
            <p className="text-xs uppercase tracking-widest font-bold opacity-70">Years of Energy <br/>Excellence</p>
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl font-display font-bold text-brand-navy tracking-tight">Our Mission: <br/> Clean, Reliable <span className="text-brand-red">Energy for All.</span></h2>
          <p className="text-gray-500 leading-relaxed text-lg">
            Founded with a vision to solve Nigeria's energy crisis, Solar King Energy has grown from a small component distributor to a full-scale renewable energy firm. 
            We believe that every home and business deserves uninterupted, affordable power.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-6">
            <div className="space-y-4">
              <div className="p-3 bg-brand-light rounded-2xl w-fit text-brand-red"><Zap className="w-6 h-6" /></div>
              <h4 className="font-bold text-brand-navy">Innovation</h4>
              <p className="text-sm text-gray-400">Always bringing the latest, high-efficiency solar tech to the market.</p>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-brand-light rounded-2xl w-fit text-brand-red"><ShieldCheck className="w-6 h-6" /></div>
              <h4 className="font-bold text-brand-navy">Integrity</h4>
              <p className="text-sm text-gray-400">Honest pricing, real ratings, and warranties that we actually stand by.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Blocks */}
      <section className="bg-brand-light py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Our Vision", icon: <Target className="w-8 h-8"/>, desc: "To see a Nigeria where green energy is the primary source of power, driving industrial growth and household comfort." },
             { title: "Global Impact", icon: <Globe className="w-8 h-8"/>, desc: "Contributing to the global reduction of carbon footprints by making renewable energy the obvious choice over fossils." },
             { title: "Client First", icon: <Users className="w-8 h-8"/>, desc: "Every system is custom-designed for the user. We listen, design, and deliver exactly what you need." }
           ].map((item, i) => (
             <div key={i} className="bg-white p-12 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
               <div className="w-16 h-16 bg-brand-navy text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-red transition-colors">
                  {item.icon}
               </div>
               <h3 className="text-2xl font-display font-bold text-brand-navy mb-4 uppercase tracking-tighter">{item.title}</h3>
               <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default About;
