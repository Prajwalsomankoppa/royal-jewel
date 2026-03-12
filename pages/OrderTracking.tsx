import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, CheckCircle, Circle, Package, Truck, Home, MapPin, Store } from 'lucide-react';

const OrderTracking: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { orders } = useStore();
  
  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">Order Not Found</h2>
        <Link to="/orders" className="bg-gold-500 text-white px-6 py-2 rounded-full font-bold hover:bg-gold-700 transition">
          Back to Orders
        </Link>
      </div>
    );
  }

  // Determine current step based on status
  // 1: Placed, 2: Processing, 3: Shipped, 4: Out for Delivery, 5: Delivered
  let currentStep = 2; // Default to Processing for new orders
  if (order.status === 'Shipped') currentStep = 3;
  if (order.status === 'Delivered') currentStep = 5;

  const steps = [
    { id: 1, title: 'Order Placed', date: order.date, icon: Package },
    { id: 2, title: 'Processing', date: 'In Progress', icon: Circle },
    { id: 3, title: 'Shipped', date: 'Pending', icon: Truck },
    { id: 4, title: 'Out for Delivery', date: 'Pending', icon: MapPin },
    { id: 5, title: 'Delivered', date: 'Pending', icon: Home },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/orders" className="flex items-center text-gray-500 hover:text-gold-700 mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Orders
        </Link>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
           {/* Header */}
           <div className="bg-deep-900 p-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                 <h1 className="text-2xl font-serif font-bold">Track Order</h1>
                 <p className="text-gray-400 text-sm mt-1">Order ID: {order.id}</p>
              </div>
              <div className="text-right">
                 <p className="text-gold-500 font-bold text-lg">
                    Estimated Delivery
                 </p>
                 <p className="text-gray-300 text-sm">3-5 Business Days</p>
              </div>
           </div>

           {/* Location Route */}
           <div className="bg-gold-50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="bg-white p-2 rounded-full border border-gray-200">
                    <Store size={20} className="text-gold-700" />
                 </div>
                 <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">From</p>
                    <p className="text-sm font-bold text-deep-900">Royal Jewels, Mumbai</p>
                 </div>
              </div>
              
              <div className="flex-1 border-t-2 border-dashed border-gray-300 mx-4 relative">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-50 px-2 text-gray-400">
                    <Truck size={14} />
                 </div>
              </div>

              <div className="flex items-center gap-3 text-right">
                 <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">To</p>
                    <p className="text-sm font-bold text-deep-900">
                       {order.shippingAddress ? order.shippingAddress.city : 'Customer Location'}
                    </p>
                    {order.shippingAddress && (
                       <p className="text-xs text-gray-500 max-w-[150px] truncate ml-auto">
                          {order.shippingAddress.street}
                       </p>
                    )}
                 </div>
                 <div className="bg-white p-2 rounded-full border border-gray-200">
                    <MapPin size={20} className="text-deep-900" />
                 </div>
              </div>
           </div>

           {/* Timeline */}
           <div className="p-8">
              <div className="relative">
                 {/* Connecting Line */}
                 <div className="absolute left-6 top-4 bottom-4 w-1 bg-gray-100"></div>
                 
                 <div className="space-y-8 relative">
                    {steps.map((step) => {
                       const isCompleted = step.id < currentStep;
                       const isCurrent = step.id === currentStep;
                       const isPending = step.id > currentStep;

                       return (
                          <div key={step.id} className="flex items-start gap-6">
                             <div className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-4 transition-all duration-300 ${
                                isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                                isCurrent ? 'bg-white border-gold-500 text-gold-500 animate-pulse' : 
                                'bg-white border-gray-200 text-gray-300'
                             }`}>
                                {isCompleted ? <CheckCircle size={20} /> : <step.icon size={20} />}
                             </div>
                             
                             <div className={`pt-2 ${isPending ? 'opacity-50' : 'opacity-100'}`}>
                                <h3 className={`font-bold text-lg ${isCurrent ? 'text-gold-700' : 'text-gray-900'}`}>
                                   {step.title}
                                </h3>
                                <p className="text-sm text-gray-500">
                                   {step.id === 1 ? step.date : isCurrent ? 'In Progress' : 'Pending'}
                                </p>
                             </div>
                          </div>
                       );
                    })}
                 </div>
              </div>
           </div>

           {/* Order Summary Preview */}
           <div className="bg-gray-50 p-6 border-t border-gray-100">
              <h3 className="font-bold text-deep-900 mb-4">Items in this shipment</h3>
              <div className="flex gap-4 overflow-x-auto pb-2">
                 {order.items.map(item => (
                    <div key={item.id} className="min-w-[80px]">
                       <img src={item.image} alt="" className="w-20 h-20 object-cover rounded border border-gray-200 bg-white" />
                       <p className="text-xs text-gray-500 mt-1 truncate w-20">{item.name}</p>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;