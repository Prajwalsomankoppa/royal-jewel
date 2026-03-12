import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProductDetails from './pages/ProductDetails';
import OrderHistory from './pages/OrderHistory';
import OrderTracking from './pages/OrderTracking';

const App: React.FC = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/track-order/:id" element={<OrderTracking />} />
            </Routes>
          </main>
          
          <footer className="bg-deep-900 text-white py-12">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                   <div className="col-span-1 md:col-span-2">
                      <h3 className="text-2xl font-serif font-bold mb-4">Royal<span className="text-gold-500">.</span>Jewels</h3>
                      <p className="text-gray-400 max-w-sm">
                         Celebrating the art of Indian craftsmanship with modern elegance. 
                         Bringing you the finest jewelry for every occasion.
                      </p>
                   </div>
                   <div>
                      <h4 className="font-bold mb-4 text-gold-500">Shop</h4>
                      <ul className="space-y-2 text-gray-400">
                         <li>New Arrivals</li>
                         <li>Best Sellers</li>
                         <li>Bridal Collection</li>
                         <li>Gift Guide</li>
                      </ul>
                   </div>
                   <div>
                      <h4 className="font-bold mb-4 text-gold-500">Support</h4>
                      <ul className="space-y-2 text-gray-400">
                         <li>Track Order</li>
                         <li>Shipping Policy</li>
                         <li>Returns</li>
                         <li>Contact Us</li>
                      </ul>
                   </div>
                </div>
                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                   © {new Date().getFullYear()} Royal Jewels. All rights reserved.
                </div>
             </div>
          </footer>
        </div>
      </HashRouter>
    </StoreProvider>
  );
};

export default App;