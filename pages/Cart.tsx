import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, Minus, Plus, ShoppingBag, CheckCircle, Printer, CreditCard, Smartphone, Loader2, CalendarClock, MapPin, LogIn, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem, Address } from '../types';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<string>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [upiId, setUpiId] = useState('');

  // Address State
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  // EMI States
  const [emiBank, setEmiBank] = useState('HDFC Bank');
  const [emiTenure, setEmiTenure] = useState('3');
  const [emiCardHolder, setEmiCardHolder] = useState('');
  const [emiCardNumber, setEmiCardNumber] = useState('');
  const [emiExpiryMonth, setEmiExpiryMonth] = useState('01');
  const [emiExpiryYear, setEmiExpiryYear] = useState('2025');

  // State to hold order details for the receipt
  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);
  const [lastOrderTotal, setLastOrderTotal] = useState(0);
  const [lastPaymentMethod, setLastPaymentMethod] = useState('');
  const [lastPaymentDetail, setLastPaymentDetail] = useState('');
  const [lastShippingAddress, setLastShippingAddress] = useState<Address | null>(null);
  const [orderId, setOrderId] = useState('');
  const [orderDate, setOrderDate] = useState('');

  const handleCheckout = async () => {
    // === LOGIN CHECK ===
    if (!user) {
      setCheckoutError('Please login to place an order.');
      return;
    }

    setCheckoutError(null);

    // Address Validation
    if (!street.trim() || !city.trim() || !pincode.trim()) {
      alert("Please enter complete delivery address.");
      return;
    }

    // Payment Validation
    if (paymentMethod === 'card' && !cardNumber.trim()) {
      alert("Please enter your card number.");
      return;
    }
    if (paymentMethod === 'upi' && !upiId.trim()) {
      alert("Please enter your UPI ID.");
      return;
    }
    if (paymentMethod === 'emi') {
      if (!emiCardHolder.trim() || !emiCardNumber.trim()) {
        alert("Please enter card details for EMI processing.");
        return;
      }
    }

    setIsProcessing(true);

    const date = new Date().toLocaleString();
    const shippingAddress: Address = { street, city, pincode };

    // Prepare payment detail string
    let paymentDetailString = '';
    if (paymentMethod === 'card') paymentDetailString = cardNumber;
    else if (paymentMethod === 'upi') paymentDetailString = upiId;
    else if (paymentMethod === 'emi') paymentDetailString = `${emiBank} (${emiTenure} Months) - Card: ${emiCardNumber.slice(-4)}`;

    try {
      // Call placeOrder from context (will throw if not logged in)
      const generatedOrderId = await placeOrder({
        paymentMethod,
        total: cartTotal,
        shippingAddress
      });

      setLastOrderItems([...cart]);
      setLastOrderTotal(cartTotal);
      setLastPaymentMethod(paymentMethod);
      setLastPaymentDetail(paymentDetailString);
      setLastShippingAddress(shippingAddress);
      setOrderId(generatedOrderId);
      setOrderDate(date);

      setOrderPlaced(true);
      setIsProcessing(false);
      clearCart();
      window.scrollTo(0, 0);
    } catch (err: any) {
      setIsProcessing(false);
      setCheckoutError(err.message || 'Failed to place order. Please try again.');
    }
  };

  const getMonthlyEmi = () => {
    const months = parseInt(emiTenure);
    return (cartTotal / months).toFixed(0);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 print:bg-white print:p-0">
        <div className="max-w-2xl w-full">
          {/* Success Message (Hide on Print) */}
          <div className="text-center mb-8 print:hidden">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-deep-900 mb-2">Order Confirmed!</h2>
            <p className="text-gray-600 mb-4">Your order has been placed successfully.</p>
            <div className="flex justify-center gap-4">
              <Link to="/orders" className="text-gold-700 font-bold hover:underline">
                View Order History
              </Link>
              <Link to={`/track-order/${orderId}`} className="text-deep-900 font-bold hover:underline">
                Track Order
              </Link>
            </div>
          </div>

          {/* Receipt Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 print:shadow-none print:border-2 print:border-gray-800">
            {/* Receipt Header */}
            <div className="flex justify-between items-start border-b border-gray-200 pb-6 mb-6">
              <div>
                <h1 className="text-2xl font-serif font-bold text-deep-900 tracking-wide">
                  Royal<span className="text-gold-500">.</span>Jewels
                </h1>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Premium Jewellery</p>
                <div className="mt-4 text-sm text-gray-600">
                  <p>123 Diamond Avenue</p>
                  <p>Mumbai, Maharashtra 400001</p>
                  <p>support@royaljewels.com</p>
                </div>
              </div>
              <div className="text-right">
                <h3 className="text-xl font-bold text-gray-400 uppercase">Receipt</h3>
                <p className="font-mono font-bold text-deep-900 text-lg mt-2">#{orderId}</p>
                <p className="text-sm text-gray-500 mt-1">{orderDate}</p>
              </div>
            </div>

            {/* Customer & Shipping Info */}
            <div className="flex justify-between mb-8">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Bill To</h4>
                <p className="font-bold text-deep-900">{user!.name}</p>
                <p className="text-sm text-gray-600">{user!.email}</p>

                {lastShippingAddress && (
                  <div className="mt-3">
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">Ship To</h4>
                    <p className="text-sm text-gray-600">{lastShippingAddress.street}</p>
                    <p className="text-sm text-gray-600">{lastShippingAddress.city} - {lastShippingAddress.pincode}</p>
                  </div>
                )}
              </div>
              <div className="text-right">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Payment Method</h4>
                <div className="font-bold text-deep-900 flex flex-col items-end">
                  {lastPaymentMethod === 'card' && (
                    <>
                      <div className="flex items-center gap-2"><CreditCard size={16} /> Credit/Debit Card</div>
                      <span className="text-sm font-normal text-gray-600">Card ending in {lastPaymentDetail.slice(-4)}</span>
                    </>
                  )}
                  {lastPaymentMethod === 'upi' && (
                    <>
                      <div className="flex items-center gap-2"><Smartphone size={16} /> UPI</div>
                      <span className="text-sm font-normal text-gray-600">{lastPaymentDetail}</span>
                    </>
                  )}
                  {lastPaymentMethod === 'emi' && (
                    <>
                      <div className="flex items-center gap-2"><CalendarClock size={16} /> EMI Options</div>
                      <span className="text-sm font-normal text-gray-600">{lastPaymentDetail}</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">Transaction ID: TXN-{Math.floor(10000000 + Math.random() * 90000000)}</p>
              </div>
            </div>

            {/* Line Items */}
            <table className="w-full mb-8">
              <thead>
                <tr className="border-b border-gray-200 text-left text-xs font-bold text-gray-500 uppercase">
                  <th className="pb-3 w-1/2">Item Description</th>
                  <th className="pb-3 text-center">Qty</th>
                  <th className="pb-3 text-right">Price</th>
                  <th className="pb-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {lastOrderItems.map((item, index) => (
                  <tr key={index} className="border-b border-gray-50">
                    <td className="py-4">
                      <p className="font-bold text-deep-900">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.category}</p>
                    </td>
                    <td className="py-4 text-center">{item.quantity}</td>
                    <td className="py-4 text-right">
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price)}
                    </td>
                    <td className="py-4 text-right font-medium">
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex flex-col items-end border-t border-gray-200 pt-6">
              <div className="w-full sm:w-1/2 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(lastOrderTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping (Insured)</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="text-lg font-bold text-deep-900">Total</span>
                  <span className="text-xl font-bold text-gold-700">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(lastOrderTotal)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 text-right mt-1">Inclusive of GST</p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-12 text-center border-t border-dashed border-gray-200 pt-6">
              <p className="text-sm font-serif font-bold text-deep-900 italic">Thank you for choosing Royal Jewels</p>
              <p className="text-xs text-gray-400 mt-2">For support, call +91 98765 43210</p>
            </div>
          </div>

          {/* Action Buttons (Hide on Print) */}
          <div className="flex gap-4 mt-8 print:hidden justify-center">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-full font-bold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Printer size={18} /> Print Receipt
            </button>
            <Link
              to="/catalog"
              className="flex items-center gap-2 px-6 py-3 bg-deep-900 text-white rounded-full font-bold hover:bg-gold-500 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <ShoppingBag size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-serif font-bold text-gray-700 mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any jewels yet.</p>
        <Link to="/catalog" className="bg-gold-500 text-white px-8 py-3 rounded-full hover:bg-gold-700 transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-deep-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex gap-4">
                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif font-medium text-lg text-deep-900">{item.name}</h3>
                      <p className="font-bold text-deep-900">
                        {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price * item.quantity)}
                      </p>
                    </div>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-medium w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-24">

              {/* Delivery Address Section */}
              <h3 className="text-lg font-bold text-deep-900 mb-4 border-b pb-4">Delivery Address</h3>
              <div className="space-y-3 mb-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Street Address</label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Flat / House No / Street"
                    className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none"
                    />
                  </div>
                  <div className="w-1/3">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Pincode</label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="123456"
                      maxLength={6}
                      className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-deep-900 mb-4 border-b pb-4">Order Summary</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="mb-6">
                <h4 className="font-bold text-deep-900 mb-3 text-sm">Payment Method</h4>
                <div className="space-y-3">
                  {/* Card Option */}
                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`border rounded-lg transition-all cursor-pointer ${paymentMethod === 'card' ? 'border-gold-500 bg-gold-50/50' : 'border-gray-200 hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-3 p-3">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'card' ? 'border-gold-500' : 'border-gray-400'}`}>
                        {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-gold-500" />}
                      </div>
                      <CreditCard size={20} className="text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">Credit/Debit Card</span>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="px-3 pb-3 animate-fade-in pl-10">
                        <input
                          type="text"
                          placeholder="Card Number (XXXX XXXX XXXX)"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          maxLength={19}
                          className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none bg-white placeholder-gray-400"
                        />
                      </div>
                    )}
                  </div>

                  {/* UPI Option */}
                  <div
                    onClick={() => setPaymentMethod('upi')}
                    className={`border rounded-lg transition-all cursor-pointer ${paymentMethod === 'upi' ? 'border-gold-500 bg-gold-50/50' : 'border-gray-200 hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-3 p-3">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'upi' ? 'border-gold-500' : 'border-gray-400'}`}>
                        {paymentMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-gold-500" />}
                      </div>
                      <Smartphone size={20} className="text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">UPI</span>
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="px-3 pb-3 animate-fade-in pl-10">
                        <input
                          type="text"
                          placeholder="UPI ID (e.g., user@bank)"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none bg-white placeholder-gray-400"
                        />
                      </div>
                    )}
                  </div>

                  {/* EMI Option */}
                  <div
                    onClick={() => setPaymentMethod('emi')}
                    className={`border rounded-lg transition-all cursor-pointer ${paymentMethod === 'emi' ? 'border-gold-500 bg-gold-50/50' : 'border-gray-200 hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-3 p-3">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'emi' ? 'border-gold-500' : 'border-gray-400'}`}>
                        {paymentMethod === 'emi' && <div className="w-2 h-2 rounded-full bg-gold-500" />}
                      </div>
                      <CalendarClock size={20} className="text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">EMI</span>
                    </div>

                    {paymentMethod === 'emi' && (
                      <div className="px-3 pb-3 animate-fade-in pl-10 space-y-3">
                        <select
                          value={emiBank}
                          onChange={(e) => setEmiBank(e.target.value)}
                          className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none bg-white"
                        >
                          <option>HDFC Bank</option>
                          <option>SBI</option>
                          <option>ICICI Bank</option>
                          <option>Axis Bank</option>
                        </select>
                        <select
                          value={emiTenure}
                          onChange={(e) => setEmiTenure(e.target.value)}
                          className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-gold-500 outline-none bg-white"
                        >
                          <option value="3">3 Months</option>
                          <option value="6">6 Months</option>
                          <option value="9">9 Months</option>
                          <option value="12">12 Months</option>
                        </select>

                        {/* EMI Card Details */}
                        <div className="bg-white p-3 rounded border border-gray-200 space-y-2 mt-2">
                          <p className="text-xs font-bold text-gray-500 uppercase">Card Details for EMI</p>
                          <input
                            type="text"
                            placeholder="Card Holder Name"
                            value={emiCardHolder}
                            onChange={(e) => setEmiCardHolder(e.target.value)}
                            className="w-full p-2 text-sm border border-gray-300 rounded outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Card Number"
                            value={emiCardNumber}
                            onChange={(e) => setEmiCardNumber(e.target.value)}
                            maxLength={19}
                            className="w-full p-2 text-sm border border-gray-300 rounded outline-none"
                          />
                          <div className="flex gap-2">
                            <select
                              value={emiExpiryMonth}
                              onChange={(e) => setEmiExpiryMonth(e.target.value)}
                              className="w-1/2 p-2 text-sm border border-gray-300 rounded outline-none"
                            >
                              {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                                <option key={m} value={m < 10 ? `0${m}` : `${m}`}>{m < 10 ? `0${m}` : `${m}`}</option>
                              ))}
                            </select>
                            <select
                              value={emiExpiryYear}
                              onChange={(e) => setEmiExpiryYear(e.target.value)}
                              className="w-1/2 p-2 text-sm border border-gray-300 rounded outline-none"
                            >
                              {Array.from({ length: 10 }, (_, i) => 2025 + i).map(y => (
                                <option key={y} value={y}>{y}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="text-xs text-gray-600 bg-white p-2 rounded border border-gray-100 flex justify-between">
                          <span>Monthly Payable:</span>
                          <span className="font-bold text-deep-900">
                            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(getMonthlyEmi()))}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-deep-900">Total</span>
                  <span className="text-xl font-bold text-gold-700">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(cartTotal)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
              </div>

              {/* Login Gate + Checkout Error */}
              {checkoutError && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4 flex items-center gap-2 text-sm">
                  <AlertTriangle size={16} className="flex-shrink-0" />
                  {checkoutError}
                </div>
              )}

              {!user ? (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-4 text-center">
                  <LogIn size={28} className="text-amber-600 mx-auto mb-2" />
                  <p className="font-bold text-deep-900 mb-1">Login Required</p>
                  <p className="text-sm text-gray-600 mb-4">Please login to place an order and generate a bill.</p>
                  <button
                    onClick={() => navigate('/login')}
                    className="w-full bg-gold-500 text-white py-3 rounded-lg font-bold hover:bg-gold-700 transition-colors flex justify-center items-center gap-2"
                  >
                    <LogIn size={18} /> Sign In to Checkout
                  </button>
                </div>
              ) : (
                <>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 flex items-center gap-2 text-sm text-green-700">
                    <CheckCircle size={16} className="flex-shrink-0" />
                    Ordering as <strong>{user.name}</strong> ({user.email})
                  </div>
                  <button
                    onClick={handleCheckout}
                    disabled={isProcessing}
                    className="w-full bg-deep-900 text-white py-4 rounded-lg font-bold hover:bg-gold-500 transition-colors duration-300 shadow-lg flex justify-center items-center gap-2"
                  >
                    {isProcessing ? (
                      <><Loader2 className="animate-spin" size={20} /> Processing...</>
                    ) : (
                      'Proceed to Checkout'
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;