import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../App';
import { Star, Truck, ShieldCheck, AlertCircle, Plus, Minus } from 'lucide-react';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = React.useState(1);

  if (!product) {
    return <div className="p-20 text-center">Product not found. <Link to="/" className="text-emerald-600">Go Home</Link></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-emerald-600">Home</Link> / 
        <span className="mx-2">{product.category}</span> / 
        <span className="text-slate-900 font-medium ml-2">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-2xl border border-slate-100 overflow-hidden relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
             {product.originalPrice > product.price && (
                <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </div>
              )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square bg-slate-50 rounded-lg border border-slate-200 cursor-pointer hover:border-emerald-500">
                <img src={product.image} className="w-full h-full object-cover opacity-70 hover:opacity-100" alt="thumb" />
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{product.name}</h1>
            <div className="text-sm text-slate-500 mb-4">By <span className="text-emerald-600 font-medium">{product.brand}</span> | SKU: {product.sku}</div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex bg-emerald-50 px-2 py-1 rounded text-emerald-700 font-bold items-center gap-1">
                {product.rating} <Star size={14} fill="currentColor" />
              </div>
              <span className="text-sm text-slate-500">{product.reviews} Verified Reviews</span>
            </div>

            <div className="flex items-end gap-3 mb-8">
              <span className="text-4xl font-bold text-slate-900">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-lg text-slate-400 line-through mb-1">₹{product.originalPrice}</span>
              )}
              <span className="text-green-600 text-sm font-bold mb-2">Inclusive of all taxes</span>
            </div>

            <div className="flex items-center gap-4 mb-8">
               <div className="flex items-center border border-slate-200 rounded-lg">
                 <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-slate-50 text-slate-600"><Minus size={18} /></button>
                 <span className="w-12 text-center font-bold text-slate-900">{qty}</span>
                 <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-slate-50 text-slate-600"><Plus size={18} /></button>
               </div>
               <button 
                onClick={() => {
                  for(let i=0; i<qty; i++) addToCart(product);
                }}
                className="flex-1 bg-emerald-600 text-white py-3.5 rounded-lg font-bold hover:bg-emerald-700 transition"
               >
                 Add to Cart
               </button>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-8 flex items-start gap-3">
              <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-bold text-blue-800 text-sm">OTC Disclaimer</h4>
                <p className="text-xs text-blue-600 mt-1">This product is an Over-The-Counter (OTC) item. It is valid for self-medication within India. Please read the label carefully before use.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Truck className="text-emerald-500" />
                <span>Standard Delivery: 2-3 Days</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <ShieldCheck className="text-emerald-500" />
                <span>Genuine Quality Guaranteed</span>
              </div>
            </div>

            {/* Tabs / Accordion Style for details */}
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Product Description</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Key Ingredients</h3>
                <p className="text-slate-600 text-sm">{product.ingredients}</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Common Uses</h3>
                <div className="flex flex-wrap gap-2">
                  {product.uses.map((use, i) => (
                    <span key={i} className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">{use}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
