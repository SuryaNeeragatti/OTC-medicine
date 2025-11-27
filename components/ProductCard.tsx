import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../App';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition group">
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="aspect-square bg-slate-50 relative overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          {product.originalPrice > product.price && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-4">
        <div className="text-xs text-slate-500 mb-1">{product.brand}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 h-10 hover:text-emerald-600 transition">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1 mb-3">
          <div className="flex bg-emerald-50 px-1.5 py-0.5 rounded text-emerald-700 text-xs font-bold items-center gap-0.5">
            {product.rating} <Star size={10} fill="currentColor" />
          </div>
          <span className="text-xs text-slate-400">({product.reviews} reviews)</span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div>
            <span className="text-lg font-bold text-slate-900">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through ml-2">₹{product.originalPrice}</span>
            )}
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-emerald-700 transition"
            aria-label="Add to cart"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
