import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, LogOut, Menu, BarChart3, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';

const Navbar: React.FC = () => {
  const { user, cart, logout } = useStore();
  const navigate = useNavigate();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-deep-900 tracking-wide">
              Royal<span className="text-gold-500">.</span>Jewels
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-gold-700 font-medium">Home</Link>
            <Link to="/catalog" className="text-gray-600 hover:text-gold-700 font-medium">Collections</Link>
            {user?.role === UserRole.CUSTOMER && (
              <Link to="/orders" className="text-gray-600 hover:text-gold-700 font-medium flex items-center gap-1">
                <Package size={18} />
                My Orders
              </Link>
            )}
            {user?.role === UserRole.ADMIN && (
              <Link to="/admin" className="text-gray-600 hover:text-gold-700 font-medium flex items-center gap-1">
                <BarChart3 size={18} />
                Analytics
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative text-gray-600 hover:text-gold-700">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                  Hello, {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                >
                  <LogOut size={22} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-gray-600 hover:text-gold-700">
                <UserIcon size={24} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;