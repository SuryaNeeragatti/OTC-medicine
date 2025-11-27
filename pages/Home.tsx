import React from 'react';
import { PRODUCTS, CATEGORIES, BLOGS, REVIEWS } from '../constants';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Truck, ShieldCheck, Tag, HelpCircle, Activity, Thermometer, Smile, Sun, Zap, PlusCircle, Heart, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap: any = {
  'activity': Activity,
  'thermometer': Thermometer,
  'smile': Smile,
  'sun': Sun,
  'zap': Zap,
  'plus-circle': PlusCircle,
  'heart': Heart,
  'user': User
};

const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-16 pb-20">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-blue-50 py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              100% Genuine OTC Products
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
              India’s Trusted <span className="text-emerald-600">OTC</span><br/>Healthcare Store
            </h1>
            <p className="text-lg text-slate-600 max-w-lg">
              Get authentic over-the-counter medicines, vitamins, and wellness essentials delivered to your doorstep. Safe, Affordable, Reliable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/#products" className="bg-emerald-600 text-white px-8 py-3.5 rounded-full font-bold text-center hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20">
                Shop OTC Medicines
              </Link>
              <Link to="/order-form" className="bg-white text-emerald-600 border border-emerald-200 px-8 py-3.5 rounded-full font-bold text-center hover:bg-emerald-50 transition">
                Upload List / Quick Order
              </Link>
            </div>
            <p className="text-xs text-slate-400 mt-4">*Only OTC products. No prescription drugs sold.</p>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 bg-white rounded-3xl p-6 shadow-2xl max-w-md mx-auto transform rotate-2 hover:rotate-0 transition duration-500">
               <img src="https://picsum.photos/600/400?random=20" alt="Healthcare" className="rounded-2xl w-full h-64 object-cover mb-6" />
               <div className="flex items-center gap-4">
                 <div className="bg-emerald-100 p-3 rounded-full">
                   <ShieldCheck className="text-emerald-600" size={24} />
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900">Expert Verified</h3>
                   <p className="text-sm text-slate-500">All products curated by pharmacists</p>
                 </div>
               </div>
            </div>
            <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-400 rounded-full blur-3xl opacity-30 -z-0"></div>
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-30 -z-0"></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: ShieldCheck, title: "Genuine Products", desc: "Sourced directly from manufacturers" },
            { icon: Truck, title: "Fast Delivery", desc: "24-48 hour delivery in metros" },
            { icon: Tag, title: "Best Prices", desc: "Save up to 20% on daily essentials" },
            { icon: HelpCircle, title: "Expert Support", desc: "Pharmacist assistance via chat" },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 hover:shadow-md transition text-center md:text-left">
              <feature.icon className="text-emerald-600 mx-auto md:mx-0 mb-3" size={32} />
              <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
              <p className="text-xs text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Shop by Category</h2>
            <p className="text-slate-500 mt-1">Explore our wide range of healthcare products</p>
          </div>
          <a href="#" className="text-emerald-600 font-medium hover:underline hidden md:block">View All</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((cat, idx) => {
            const Icon = iconMap[cat.icon];
            return (
              <div key={idx} className="flex flex-col items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 hover:border-emerald-200 hover:shadow-lg transition cursor-pointer group">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <Icon size={24} />
                </div>
                <span className="text-sm font-medium text-center text-slate-700 group-hover:text-emerald-700">{cat.name}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured OTC Products</h2>
            <p className="text-slate-500 mt-1">Top rated wellness essentials for you</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Health & Wellness Corner</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map(blog => (
              <div key={blog.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="text-xs text-emerald-600 font-bold mb-2">{blog.date}</div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{blog.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{blog.excerpt}</p>
                  <a href="#" className="text-emerald-700 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">Read Article <ArrowRight size={14} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 w-full mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map(review => (
            <div key={review.id} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex gap-1 text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} stroke="currentColor" className={i < review.rating ? "" : "text-slate-300"} />
                ))}
              </div>
              <p className="text-slate-700 text-sm mb-4 italic">"{review.comment}"</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">{review.user}</span>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

// Simple Star icon override just for the reviews map above if needed, but imported one works
import { Star } from 'lucide-react';

export default Home;
