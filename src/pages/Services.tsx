import React from 'react';
import { Home, Building2, Wrench, Battery, Sun, Zap, ShieldCheck, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';

const Services: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-24 px-4 text-center overflow-hidden relative">
        <div className="absolute top-0 inset-x-0 h-full opacity-10 flex justify-center items-center pointer-events-none">
           <Sun className="w-[800px] h-[800px] text-white animate-spin-slow" />
        </div>
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-display font-bold text-white tracking-tighter"
          >
            OUR <span className="text-brand-red">SERVICES.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white/60 text-lg md:text-xl font-light"
          >
            Comprehensive solar solutions designed for maximum efficiency and durability. 
            From initial design to life-long maintenance.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 py-24 space-y-32">
        {[
          {
            title: "Residential Solar",
            desc: "Custom solar system designs for homes of all sizes. We analyze your monthly bills and power needs to build a system that guarantees 24/7 power for your family.",
            features: ["Rooftop Optimization", "Smart Inverter Setup", "Battery Backup Systems", "Mobile Monitoring"],
            icon: <Home className="w-12 h-12" />,
            img: "https://i.postimg.cc/d09RY95r/solar-king-1.png"
          },
          {
            title: "Commercial & Industrial",
            desc: "Scaling power for offices, factories, and retail spaces. Reduce your operational costs significantly by switching to renewable solar energy for your business operations.",
            features: ["High-Capacity Arrays", "Load Balancing", "Net Metering Ready", "Business Continuity Plans"],
            icon: <Building2 className="w-12 h-12" />,
            img: "https://i.postimg.cc/PxrWr87v/solar-king-3.png",
            reverse: true
          },
          {
            title: "Maintenance & Support",
            desc: "Is your system underperforming? Solar King Energy provides professional maintenance, panel cleaning, and battery health checks for all brands of solar systems.",
            features: ["Panel Deep Cleaning", "Wiring Audits", "Inverter Firmware Updates", "Battery Desulfation"],
            icon: <Wrench className="w-12 h-12" />,
            img: "https://i.postimg.cc/YSxNHxb5/solar-king-4.png"
          }
        ].map((service, i) => (
          <div key={i} className={`flex flex-col ${service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 md:gap-24`}>
            <div className="flex-1 space-y-8">
              <div className="w-20 h-20 bg-brand-navy text-white rounded-[24px] flex items-center justify-center border-4 border-brand-red/10">
                {service.icon}
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-display font-bold text-brand-navy tracking-tight uppercase">{service.title}</h2>
                <p className="text-gray-500 text-lg leading-relaxed">{service.desc}</p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm font-bold text-brand-navy">
                    <div className="w-6 h-6 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
                       <Zap className="w-3 h-3" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl border-8 border-brand-light">
                <img src={service.img} className="w-full h-full object-cover" alt={service.title} referrerPolicy="no-referrer" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-10 right-10 bg-white p-6 rounded-3xl shadow-xl flex items-center gap-4 border border-gray-100">
                <div className="p-3 bg-green-50 rounded-2xl text-green-600">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                   <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Certified Service</p>
                   <p className="font-bold text-brand-navy">Professional Guarantee</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Why Us Strip */}
      <section className="bg-brand-navy py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
           {[
             { label: "Design", icon: <Sun />, text: "Engineered for maximum yield" },
             { label: "Quality", icon: <Award />, text: "Tier 1 components only" },
             { label: "Support", icon: <HeartPulse />, text: "24/7 technical assistance" },
             { label: "Warranty", icon: <ShieldCheck />, text: "Unbeatable long-term cover" }
           ].map((item, i) => (
             <div key={i} className="space-y-4">
               <div className="w-16 h-16 mx-auto text-brand-red">
                 {React.cloneElement(item.icon as React.ReactElement, { className: "w-full h-full" })}
               </div>
               <h4 className="font-display font-bold text-lg uppercase tracking-wider">{item.label}</h4>
               <p className="text-white/40 text-sm">{item.text}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

const Award = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
);

export default Services;
