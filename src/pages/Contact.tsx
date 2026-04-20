import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send, Clock, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    alert('Thank you for your message! Our team will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-brand-navy pt-32 pb-24 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-display font-bold text-white tracking-tighter"
          >
            LET'S <span className="text-brand-red">CONNECT.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white/60 text-lg md:text-xl font-light"
          >
            Have questions about solar? Our team of engineers is ready to help you 
            design the perfect energy system for your needs.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-brand-navy uppercase tracking-tight">Direct <span className="text-brand-red">Channels</span></h2>
            <p className="text-gray-500 leading-relaxed text-lg">
              Feel free to reach out via any of our official channels. We usually respond within 2 hours during business hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-brand-light p-8 rounded-[32px] space-y-4 border border-gray-100 hover:border-brand-red/20 transition-all group">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all shadow-sm">
                 <Phone className="w-5 h-5" />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Call Us</p>
                  <p className="font-bold text-brand-navy">+234 703 864 4539</p>
               </div>
            </div>
            <div className="bg-brand-light p-8 rounded-[32px] space-y-4 border border-gray-100 hover:border-brand-red/20 transition-all group">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all shadow-sm">
                 <Mail className="w-5 h-5" />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Email Us</p>
                  <p className="font-bold text-brand-navy whitespace-nowrap">sales@solarking.energy</p>
               </div>
            </div>
            <div className="bg-brand-light p-8 rounded-[32px] space-y-4 border border-gray-100 hover:border-brand-red/20 transition-all group">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all shadow-sm">
                 <MessageSquare className="w-5 h-5" />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">WhatsApp</p>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="font-bold text-brand-navy hover:text-brand-red transition-colors">Start a Chat</a>
               </div>
            </div>
            <div className="bg-brand-light p-8 rounded-[32px] space-y-4 border border-gray-100 hover:border-brand-red/20 transition-all group">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all shadow-sm">
                 <Clock className="w-5 h-5" />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Timing</p>
                  <p className="font-bold text-brand-navy">Mon - Sat, 8AM - 6PM</p>
               </div>
            </div>
          </div>

          <div className="p-10 bg-brand-navy text-white rounded-[40px] space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/20 rounded-full blur-3xl -mr-16 -mt-16" />
            <h3 className="font-display font-bold text-xl uppercase tracking-wider relative z-10">Our Main Hub</h3>
            <div className="flex items-start gap-4 text-white/70 relative z-10">
              <MapPin className="w-6 h-6 text-brand-red flex-shrink-0" />
              <p>123 Solar Avenue, Victoria Island Extension, <br/>Lagos State, Nigeria.</p>
            </div>
            <div className="aspect-video w-full rounded-2xl overflow-hidden grayscale contrast-125 opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
               <img src="https://picsum.photos/seed/location-map/800/450" className="w-full h-full object-cover" alt="Location" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-2xl border border-gray-100">
          <div className="space-y-4 mb-8">
            <h3 className="text-3xl font-display font-bold text-brand-navy uppercase tracking-tight">Drop an <span className="text-brand-red">Inquiry</span></h3>
            <p className="text-gray-400 text-sm">Fill out the form below and an engineer will contact you.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-brand-navy tracking-widest px-1">Full Name</label>
                <input 
                  type="text" required
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-brand-red/20 transition-all"
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-brand-navy tracking-widest px-1">Email Address</label>
                <input 
                  type="email" required
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-brand-red/20 transition-all"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-brand-navy tracking-widest px-1">Phone Number</label>
                <input 
                  type="tel" required
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-brand-red/20 transition-all"
                  value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-brand-navy tracking-widest px-1">Subject</label>
                <input 
                  type="text" required
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-brand-red/20 transition-all"
                  value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-brand-navy tracking-widest px-1">Message</label>
              <textarea 
                rows={5} required
                className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-brand-red/20 transition-all resize-none"
                value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
              />
            </div>
            <button type="submit" className="w-full btn-secondary py-5 text-lg group">
               Send Message <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
