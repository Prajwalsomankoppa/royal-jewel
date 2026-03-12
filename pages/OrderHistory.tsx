import React from 'react';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';
import { Navigate, Link } from 'react-router-dom';
import { Package, ArrowLeft, ShoppingBag, MapPin } from 'lucide-react';

const OrderHistory: React.FC = () => {
  const { user, orders } = useStore();

  if (!user || user.role !== UserRole.CUSTOMER) {
    return <Navigate to="/login" />;
  }

  // Filter orders for the current user
  const myOrders = orders.filter(o => o.userId === user.id);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center text-gray-500 hover:text-gold-700 mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Shop
        </Link>

        <h1 className="text-3xl font-serif font-bold text-deep-900 mb-8">My Orders</h1>

        {myOrders.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
            <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't bought anything yet. Discover our collection today!</p>
            <Link to="/catalog" className="bg-gold-500 text-white px-8 py-3 rounded-full hover:bg-gold-700 transition inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {myOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 p-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Order Placed</p>
                      <p className="text-sm font-medium text-gray-900">{order.date}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Total</p>
                      <p className="text-sm font-medium text-gray-900">
                         {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(order.total)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Ship To</p>
                      <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-3">
                     <Link 
                       to={`/track-order/${order.id}`}
                       className="bg-white border border-gray-200 hover:border-gold-500 text-gray-700 hover:text-gold-700 px-4 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1"
                     >
                        <MapPin size={14} /> Track
                     </Link>
                     <div>
                       <p className="text-xs text-gray-500 font-mono text-right">#{order.id}</p>
                       <span className="inline-block mt-1 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full font-bold">
                         {order.status}
                       </span>
                     </div>
                  </div>
                </div>

                <div className="p-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4 mb-4 last:mb-0">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md bg-gray-100" />
                      <div>
                        <Link to={`/product/${item.id}`} className="font-bold text-deep-900 hover:text-gold-700 transition-colors">
                          {item.name}
                        </Link>
                        <p className="text-xs text-gray-500 mb-1">{item.material} • {item.purity}</p>
                        <p className="text-sm text-gray-700">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;