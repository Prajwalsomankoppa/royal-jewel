import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Clock, TrendingUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import MarketPricePopup from '../components/MarketPricePopup';

const Home: React.FC = () => {
  const { products } = useStore();
  const featuredProducts = products.slice(0, 4);
  const [showRates, setShowRates] = useState(true);

  return (
    <div className="min-h-screen">
      {/* Daily Rates Pop-up */}
      {showRates && <MarketPricePopup onClose={() => setShowRates(false)} />}

      {/* Hero Section */}
      <section className="relative h-[600px] bg-deep-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-start">
          <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6 leading-tight">
            Elegance <br />
            <span className="text-gold-500">Personified</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-xl">
            Discover our exclusive collection of handcrafted Indian jewellery. 
            From traditional Kundan to modern minimalism.
          </p>
          <div className="flex gap-4">
            <Link
              to="/catalog"
              className="bg-gold-500 hover:bg-gold-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center gap-2 transform hover:translate-x-1"
            >
              Shop Collection <ArrowRight size={20} />
            </Link>
            <button 
              onClick={() => setShowRates(true)}
              className="bg-white/10 hover:bg-white/20 backdrop-blur text-white font-bold py-4 px-6 rounded-full transition-all border border-white/30 flex items-center gap-2"
            >
              <TrendingUp size={20} /> View Rates
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 bg-gold-100/50 rounded-lg">
              <ShieldCheck className="text-gold-700" size={32} />
              <div>
                <h3 className="font-bold text-deep-900">Hallmarked Purity</h3>
                <p className="text-sm text-gray-600">Certified quality you can trust</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-gold-100/50 rounded-lg">
              <Truck className="text-gold-700" size={32} />
              <div>
                <h3 className="font-bold text-deep-900">Pan India Delivery</h3>
                <p className="text-sm text-gray-600">Insured shipping to your doorstep</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-gold-100/50 rounded-lg">
              <Clock className="text-gold-700" size={32} />
              <div>
                <h3 className="font-bold text-deep-900">Lifetime Support</h3>
                <p className="text-sm text-gray-600">Cleaning and repair services</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-deep-900 mb-2">Trending Now</h2>
              <p className="text-gray-600">Handpicked favourites just for you</p>
            </div>
            <Link to="/catalog" className="text-gold-700 font-bold hover:underline">View All</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;