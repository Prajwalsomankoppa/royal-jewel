import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, getProductRating } = useStore();
  const currentRating = getProductRating(product.id) || product.rating; 

  const getPurityColor = (material: string) => {
    switch (material.toLowerCase()) {
      case 'gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'silver': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'platinum': return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'rose gold': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white group rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-100 block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
          <Star size={12} className="text-gold-500 fill-gold-500" />
          <span className="text-xs font-bold text-gray-800">{currentRating}</span>
        </div>
        <div className="absolute bottom-2 left-2 flex gap-1 z-10">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getPurityColor(product.material)}`}>
            {product.purity} {product.material}
          </span>
        </div>
      </Link>
      
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs text-gold-700 font-bold uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <Link to={`/product/${product.id}`} className="block mb-2">
          <h3 className="text-base font-serif font-semibold text-gray-900 truncate hover:text-gold-700 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-gray-900">
            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="bg-deep-900 hover:bg-gold-500 text-white p-2 rounded-full transition-colors duration-300"
            aria-label="Add to cart"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
