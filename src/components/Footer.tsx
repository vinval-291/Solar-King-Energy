import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <Sun className="text-brand-red w-8 h-8" />
              <span className="font-display font-bold text-2xl tracking-tighter">
                SOLAR KING
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Powering a sustainable future with high-quality solar technology and professional installation services. Reliable. Affordable. Sustainable.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-red transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop Products</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">Categories</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/shop?category=Solar Panels" className="hover:text-white transition-colors">Solar Panels</Link></li>
              <li><Link to="/shop?category=Inverters" className="hover:text-white transition-colors">Inverters</Link></li>
              <li><Link to="/shop?category=Batteries" className="hover:text-white transition-colors">Batteries</Link></li>
              <li><Link to="/shop?category=Complete Solar Kits" className="hover:text-white transition-colors">Full Solar Kits</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-red" />
                <span>+234 703 864 4539</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-red" />
                <span>sales@solarking.energy</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-red" />
                <span>Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Solar King Energy Ltd. All rights reserved. Designed for excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
