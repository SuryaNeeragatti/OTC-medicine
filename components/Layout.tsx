import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Heart, Phone, MapPin } from 'lucide-react';
import { useCart } from '../App';

export const Header: React.FC = () => {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-emerald-600 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p>🇮🇳 India's Trusted OTC Healthcare Store</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><Phone size={12} /> +91 1800-123-4567</span>
            <span className="hidden sm:inline">Free Shipping above ₹999</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-emerald-700 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
              <Heart size={20} fill="currentColor" />
            </div>
            TrustWell OTC
          </Link>

          {/* Search Bar - Hidden on mobile, visible on md+ */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
            <input 
              type="text" 
              placeholder="Search for medicines, health products..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-slate-50"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
            <button className="absolute right-1 top-1 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-emerald-700 transition">
              Search
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link to="/order-form" className="hidden sm:block text-slate-600 hover:text-emerald-600 font-medium">
              Quick Order
            </Link>
            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-emerald-600 transition">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Search */}
        <div className="md:hidden mt-4 pb-2">
           <div className="relative">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg bg-slate-50"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-t border-slate-100">
          <ul className="flex flex-col p-4 gap-3 text-slate-700 font-medium">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/order-form" onClick={() => setIsMenuOpen(false)}>Quick Order</Link></li>
            <li><Link to="/cart" onClick={() => setIsMenuOpen(false)}>Cart</Link></li>
            <li className="text-slate-400 text-sm mt-2 pt-2 border-t">Categories</li>
            <li><Link to="/#categories" onClick={() => setIsMenuOpen(false)}>Pain Relief</Link></li>
            <li><Link to="/#categories" onClick={() => setIsMenuOpen(false)}>Vitamins</Link></li>
            <li><Link to="/#categories" onClick={() => setIsMenuOpen(false)}>Skin Care</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
             <Heart size={20} className="text-emerald-500" fill="currentColor" /> TrustWell OTC
          </h3>
          <p className="text-sm leading-relaxed mb-4">
            India's most trusted online pharmacy for OTC medicines. We ensure genuine products, fast delivery, and expert support.
          </p>
          <div className="flex gap-2">
            <span className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 cursor-pointer transition">FB</span>
            <span className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 cursor-pointer transition">TW</span>
            <span className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 cursor-pointer transition">IG</span>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-emerald-400">Home</Link></li>
            <li><Link to="/order-form" className="hover:text-emerald-400">Order Form</Link></li>
            <li><a href="#" className="hover:text-emerald-400">About Us</a></li>
            <li><a href="#" className="hover:text-emerald-400">Contact</a></li>
            <li><a href="#" className="hover:text-emerald-400">Blog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Policy</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-emerald-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-emerald-400">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-emerald-400">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-emerald-400">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-emerald-400">Editorial Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 shrink-0 text-emerald-500" />
              <span>123 Health Park, Tech City,<br />Bangalore, KA 560100</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-emerald-500" />
              <span>+91 1800-123-4567</span>
            </li>
            <li className="flex items-center gap-2">
               <span className="text-emerald-500 font-bold">@</span>
               <span>support@trustwellotc.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 pt-8">
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
          <h5 className="text-yellow-500 font-bold mb-1 text-sm">⚠️ Important Disclaimer</h5>
          <p className="text-xs text-yellow-200/80">
            TrustWell OTC sells only Over-The-Counter (OTC) products. We do NOT sell Schedule H, H1, or X drugs. 
            Information provided on this website is for informational purposes only and is not a substitute for professional medical advice. 
            Always consult a physician before starting any new medication.
          </p>
        </div>
        <div className="text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} TrustWell OTC India Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
