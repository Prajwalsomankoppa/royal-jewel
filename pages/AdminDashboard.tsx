import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MESSY_SALES_DATA } from '../constants';
import { analyzeSalesData } from '../services/geminiService';
import { UserRole, InsightResponse, Product, ProductCategory } from '../types';
import { useMarketRates } from '../hooks/useMarketRates';
import { Navigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';
import { Wand2, AlertTriangle, Database, CheckCircle, Loader2, Star, X, Check, MessageSquare, Calendar, Plus, Package, Trash2, ShoppingBag, TrendingUp, IndianRupee, Pencil, Save } from 'lucide-react';

const COLORS = ['#D4AF37', '#1A1A1A', '#AA8C2C', '#4B5563', '#9CA3AF'];

const AdminDashboard: React.FC = () => {
  const { user, reviews, moderateReview, products, addProduct, removeProduct, updateProductPrice, orders } = useStore();
  const { rates: liveRates, loading: ratesLoading, refresh: refreshLiveRates, adminSave: saveAdminRates } = useMarketRates();
  const [isLoading, setIsLoading] = useState(false);
  const [insight, setInsight] = useState<InsightResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'analytics' | 'history' | 'reviews' | 'inventory' | 'prices'>('analytics');

  // Price editing state per product (productId -> draft price string)
  const [priceEdits, setPriceEdits] = useState<Record<string, string>>({});
  const [savingPrice, setSavingPrice] = useState<string | null>(null);
  const [priceSaved, setPriceSaved] = useState<string | null>(null);

  // Market rates edit state
  const [editingRates, setEditingRates] = useState(false);
  const [editGold24k, setEditGold24k] = useState('');
  const [editGold22k, setEditGold22k] = useState('');
  const [editSilver, setEditSilver] = useState('');
  const [savingRates, setSavingRates] = useState(false);
  const [ratesSaved, setRatesSaved] = useState(false);

  // Date State
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  // Inventory Form State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: ProductCategory.NECKLACE,
    price: 0,
    image: '',
    description: '',
    material: 'Gold',
    purity: '',
    weight: '',
    rating: 0
  });

  if (!user || user.role !== UserRole.ADMIN) {
    return <Navigate to="/login" />;
  }

  const handleAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeSalesData(startDate, endDate);
      setInsight(data);
    } catch (err) {
      setError("Failed to analyze data. Please check API Key configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price && newProduct.image) {
      const productToAdd: Product = {
        id: 'p' + Date.now(),
        name: newProduct.name!,
        category: newProduct.category as ProductCategory,
        price: Number(newProduct.price),
        image: newProduct.image!,
        description: newProduct.description || '',
        material: newProduct.material || 'Gold',
        purity: newProduct.purity || '',
        weight: newProduct.weight || '',
        rating: 0
      };
      addProduct(productToAdd);
      // Reset form
      setNewProduct({
        name: '',
        category: ProductCategory.NECKLACE,
        price: 0,
        image: '',
        description: '',
        material: 'Gold',
        purity: '',
        weight: '',
        rating: 0
      });
      alert('Product added successfully!');
    }
  };

  const pendingReviews = reviews.filter(r => r.status === 'pending');

  // --- Inline product price save handler ---
  const handleSavePrice = async (productId: string) => {
    const raw = priceEdits[productId];
    const val = parseFloat(raw);
    if (!raw || isNaN(val) || val <= 0) return;
    setSavingPrice(productId);
    await updateProductPrice(productId, val);
    setSavingPrice(null);
    setPriceSaved(productId);
    setTimeout(() => setPriceSaved(null), 2000);
  };

  // --- Market rates save handler ---
  const handleStartEditRates = () => {
    if (liveRates) {
      setEditGold24k(String(liveRates.gold_24k));
      setEditGold22k(String(liveRates.gold_22k));
      setEditSilver(String(liveRates.silver));
    }
    setEditingRates(true);
  };

  const handleSaveRates = async () => {
    setSavingRates(true);
    try {
      await saveAdminRates(
        parseFloat(editGold24k) || 0,
        parseFloat(editGold22k) || 0,
        parseFloat(editSilver) || 0
      );
      setRatesSaved(true);
      setEditingRates(false);
      setTimeout(() => setRatesSaved(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSavingRates(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-deep-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage your business operations</p>
          </div>
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'analytics' ? 'bg-deep-900 text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'history' ? 'bg-deep-900 text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              Sales History
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'inventory' ? 'bg-deep-900 text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              Inventory
            </button>
            <button
              onClick={() => setActiveTab('prices')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'prices' ? 'bg-deep-900 text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              <IndianRupee size={14} /> Prices
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === 'reviews' ? 'bg-deep-900 text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              Reviews
              {pendingReviews.length > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">{pendingReviews.length}</span>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'analytics' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Control Panel */}
              <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="bg-gold-100 p-3 rounded-full hidden md:block">
                    <Database size={24} className="text-gold-700" />
                  </div>
                  <div>
                    <h2 className="font-bold text-deep-900">Data Wrangling Engine</h2>
                    <p className="text-sm text-gray-500">Clean, standardize, and analyze disparate data sources.</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                  <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 w-full md:w-auto">
                    <Calendar size={16} className="text-gray-500" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="bg-transparent text-sm focus:outline-none text-gray-700"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="bg-transparent text-sm focus:outline-none text-gray-700"
                    />
                  </div>

                  <button
                    onClick={handleAnalysis}
                    disabled={isLoading}
                    className="w-full md:w-auto bg-deep-900 hover:bg-gold-500 text-white font-bold py-2.5 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin" size={18} /> Processing...
                      </>
                    ) : (
                      <>
                        <Wand2 size={18} /> Generate Report
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Raw Data Preview (Collapsed or Small) */}
              <div className="lg:col-span-3">
                <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <summary className="p-4 cursor-pointer flex items-center justify-between bg-gray-50 group-open:bg-white transition-colors">
                    <div className="flex items-center gap-2 text-gray-700">
                      <AlertTriangle size={18} className="text-orange-500" />
                      <span className="font-medium text-sm">View Raw Input Data (Simulated Messy Sources)</span>
                    </div>
                    <span className="text-xs text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="p-4 bg-gray-900 overflow-x-auto">
                    <pre className="text-xs text-green-400 font-mono">{JSON.stringify(MESSY_SALES_DATA, null, 2)}</pre>
                  </div>
                </details>
              </div>
            </div>

            {/* Results Section */}
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-8 border border-red-100 flex items-center gap-2">
                <AlertTriangle size={20} />
                {error}
              </div>
            )}

            {insight && (
              <div className="space-y-8 animate-fade-in pb-12">
                {/* Insights Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-deep-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-5 rounded-bl-full -mr-4 -mt-4"></div>
                    <h3 className="font-serif font-bold text-xl mb-4 text-gold-500 flex items-center gap-2">
                      <CheckCircle size={20} /> Data Engineering Log
                    </h3>
                    <p className="leading-relaxed opacity-90 text-sm whitespace-pre-wrap">{insight.summary}</p>
                  </div>
                  <div className="bg-gold-500 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-bl-full -mr-4 -mt-4"></div>
                    <h3 className="font-serif font-bold text-xl mb-4 text-deep-900 flex items-center gap-2">
                      <Star size={20} /> AI Recommendation
                    </h3>
                    <p className="leading-relaxed font-medium">{insight.recommendation}</p>
                  </div>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                  {/* Sales Trend Chart */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-1 lg:col-span-2">
                    <h3 className="text-lg font-bold text-deep-900 mb-6 border-l-4 border-gold-500 pl-3">Sales Trends</h3>
                    <div className="h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={insight.salesTrend}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `₹${value / 1000}k`} />
                          <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            formatter={(value: number) => [new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value), 'Revenue']}
                            cursor={{ fill: '#F3F4F6' }}
                          />
                          <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                            {insight.salesTrend.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#1A1A1A' : '#D4AF37'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Best Selling Categories (Pie) */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-deep-900 mb-6 border-l-4 border-gold-500 pl-3">Sales by Category</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={insight.salesByCategory}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {insight.salesByCategory.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)} />
                          <Legend verticalAlign="bottom" height={36} iconType="circle" />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Regional Sales (Horizontal Bar) */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-deep-900 mb-6 border-l-4 border-gold-500 pl-3">Regional Performance</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={insight.salesByRegion} margin={{ left: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                          <XAxis type="number" hide />
                          <YAxis type="category" dataKey="region" width={80} tick={{ fontSize: 12, fill: '#4B5563' }} axisLine={false} tickLine={false} />
                          <Tooltip formatter={(value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)} cursor={{ fill: 'transparent' }} />
                          <Bar dataKey="sales" fill="#1A1A1A" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </>
        )}

        {/* New Sales History Tab */}
        {activeTab === 'history' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-deep-900 mb-6 flex items-center gap-2">
              <ShoppingBag size={20} className="text-gold-500" />
              Real-time Order History
            </h3>
            {orders.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-500">No orders have been placed in this session yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                      <th className="pb-3 pl-2">Order ID</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Items</th>
                      <th className="pb-3">Total</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 pl-2 font-mono text-sm text-gray-600">{order.id}</td>
                        <td className="py-4 font-bold text-deep-900 text-sm">
                          {order.customerName}
                          <span className="block text-xs font-normal text-gray-400">Via {order.paymentMethod.toUpperCase()}</span>
                        </td>
                        <td className="py-4 text-sm text-gray-600">{order.date}</td>
                        <td className="py-4 text-sm text-gray-600">
                          {order.items.length} items
                          <div className="text-xs text-gray-400 truncate max-w-[200px]">
                            {order.items.map(i => i.name).join(', ')}
                          </div>
                        </td>
                        <td className="py-4 font-bold text-deep-900">
                          {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(order.total)}
                        </td>
                        <td className="py-4">
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add New Product Form */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="text-xl font-bold text-deep-900 mb-6 flex items-center gap-2">
                  <Plus size={20} className="text-gold-500" />
                  Add New Product
                </h3>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                    <input
                      type="text"
                      required
                      value={newProduct.name}
                      onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gold-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select
                        value={newProduct.category}
                        onChange={e => setNewProduct({ ...newProduct, category: e.target.value as ProductCategory })}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gold-500 outline-none"
                      >
                        {Object.values(ProductCategory).map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={newProduct.price}
                        onChange={e => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gold-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input
                      type="url"
                      required
                      placeholder="https://..."
                      value={newProduct.image}
                      onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gold-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Material</label>
                      <select
                        value={newProduct.material}
                        onChange={e => setNewProduct({ ...newProduct, material: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-gold-500 outline-none"
                      >
                        <option value="Gold">Gold</option>
                        <option value="Silver">Silver</option>
                        <option value="Platinum">Platinum</option>
                        <option value="Diamond">Diamond</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Purity</label>
                      <input
                        type="text"
                        placeholder="22K"
                        value={newProduct.purity}
                        onChange={e => setNewProduct({ ...newProduct, purity: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-gold-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Weight</label>
                      <input
                        type="text"
                        placeholder="10g"
                        value={newProduct.weight}
                        onChange={e => setNewProduct({ ...newProduct, weight: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-gold-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={newProduct.description}
                      onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gold-500 outline-none"
                    />
                  </div>

                  <button type="submit" className="w-full bg-deep-900 text-white font-bold py-3 rounded-lg hover:bg-gold-500 transition-colors">
                    Add Product
                  </button>
                </form>
              </div>
            </div>

            {/* Existing Inventory List */}
            <div className="lg:col-span-2">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-deep-900 mb-6 flex items-center gap-2">
                  <Package size={20} className="text-gold-500" />
                  Current Inventory ({products.length})
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                        <th className="pb-3 pl-2">Product</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Price</th>
                        <th className="pb-3 text-right pr-2">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.map((product) => (
                        <tr key={product.id} className="group hover:bg-gray-50 transition-colors">
                          <td className="py-3 pl-2">
                            <div className="flex items-center gap-3">
                              <img src={product.image} alt="" className="w-10 h-10 rounded object-cover bg-gray-100" />
                              <div>
                                <p className="font-bold text-gray-900 text-sm">{product.name}</p>
                                <p className="text-xs text-gray-500">{product.material} • {product.weight}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 text-sm text-gray-600">
                            <span className="bg-gray-100 px-2 py-1 rounded text-xs">{product.category}</span>
                          </td>
                          <td className="py-3 text-sm font-medium text-gray-900">
                            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                          </td>
                          <td className="py-3 text-right pr-2">
                            <button
                              onClick={() => {
                                if (window.confirm('Are you sure you want to remove this item?')) {
                                  removeProduct(product.id);
                                }
                              }}
                              className="text-gray-400 hover:text-red-600 transition-colors p-1"
                              title="Remove Product"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'prices' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* ── Panel 1: Product Price Editor ── */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-deep-900 to-gray-800 px-6 py-4 flex items-center gap-3">
                <IndianRupee className="text-gold-500" size={20} />
                <div>
                  <h3 className="text-white font-bold">Product Price Manager</h3>
                  <p className="text-gray-400 text-xs">Edit price of any item inline and save</p>
                </div>
              </div>
              <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                {products.map(product => {
                  const draft = priceEdits[product.id];
                  const isSaving = savingPrice === product.id;
                  const isSaved = priceSaved === product.id;
                  return (
                    <div key={product.id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                      <img src={product.image} alt="" className="w-10 h-10 rounded object-cover bg-gray-100 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">{product.name}</p>
                        <p className="text-xs text-gray-400">{product.category} • {product.material}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                          <input
                            type="number"
                            min="0"
                            className="w-28 pl-6 pr-2 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                            placeholder={String(product.price)}
                            value={draft ?? ''}
                            onChange={e => setPriceEdits(prev => ({ ...prev, [product.id]: e.target.value }))}
                          />
                        </div>
                        <button
                          onClick={() => handleSavePrice(product.id)}
                          disabled={isSaving || !draft}
                          className={`p-1.5 rounded-lg flex items-center gap-1 text-xs font-semibold transition-all ${isSaved
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gold-500 hover:bg-gold-700 text-white disabled:opacity-40'
                            }`}
                          title="Save price"
                        >
                          {isSaving ? <Loader2 size={14} className="animate-spin" /> : isSaved ? <Check size={14} /> : <Save size={14} />}
                          {isSaved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Panel 2: Daily Market Rates ── */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-gold-700 to-gold-500 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TrendingUp className="text-white" size={20} />
                  <div>
                    <h3 className="text-white font-bold">Daily Metal Rates</h3>
                    <p className="text-white/70 text-xs">Updates reflect instantly on the homepage popup</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {liveRates && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      liveRates.source === 'api' ? 'bg-green-500/30 text-white' :
                      liveRates.source === 'manual' ? 'bg-blue-500/30 text-white' :
                      'bg-yellow-500/30 text-white'
                    }`}>
                      {liveRates.source === 'api' ? '● Live' : liveRates.source === 'manual' ? '● Admin Set' : '● Estimated'}
                    </span>
                  )}
                  {!editingRates && (
                    <button
                      onClick={handleStartEditRates}
                      className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Pencil size={13} /> Override Rates
                    </button>
                  )}
                </div>
              </div>

              {ratesLoading && !liveRates ? (
                <div className="flex items-center justify-center py-8 gap-2 text-gray-400">
                  <Loader2 size={18} className="animate-spin" /> Loading rates...
                </div>
              ) : !editingRates ? (
                <div className="divide-y divide-gray-100">
                  {liveRates && (
                    <>
                      <div className="flex items-center px-6 py-4 hover:bg-gray-50">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-lg">🥇</span>
                          <div><p className="font-bold text-sm text-yellow-600">24K Gold</p><p className="text-[10px] text-gray-400">per gram</p></div>
                        </div>
                        <p className="font-bold text-lg text-deep-900">₹{liveRates.gold_24k.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="flex items-center px-6 py-4 hover:bg-gray-50">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-lg">✨</span>
                          <div><p className="font-bold text-sm text-amber-700">22K Gold</p><p className="text-[10px] text-gray-400">per gram</p></div>
                        </div>
                        <p className="font-bold text-lg text-deep-900">₹{liveRates.gold_22k.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="flex items-center px-6 py-4 hover:bg-gray-50">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-lg">🥈</span>
                          <div><p className="font-bold text-sm text-gray-600">Silver</p><p className="text-[10px] text-gray-400">per gram</p></div>
                        </div>
                        <p className="font-bold text-lg text-deep-900">₹{liveRates.silver.toLocaleString('en-IN')}</p>
                      </div>
                    </>
                  )}
                  {ratesSaved && (
                    <div className="px-6 py-3 bg-green-50 text-green-700 text-sm font-semibold flex items-center gap-2">
                      <Check size={16} /> Rates updated successfully!
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="border border-gray-200 rounded-xl p-4">
                      <p className="font-bold text-sm text-yellow-600 mb-2">24K Gold <span className="text-gray-400 font-normal">per gram</span></p>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">₹</span>
                        <input type="number" min="0" value={editGold24k} onChange={e => setEditGold24k(e.target.value)}
                          className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gold-500 outline-none" />
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded-xl p-4">
                      <p className="font-bold text-sm text-amber-700 mb-2">22K Gold <span className="text-gray-400 font-normal">per gram</span></p>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">₹</span>
                        <input type="number" min="0" value={editGold22k} onChange={e => setEditGold22k(e.target.value)}
                          className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gold-500 outline-none" />
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded-xl p-4">
                      <p className="font-bold text-sm text-gray-600 mb-2">Silver <span className="text-gray-400 font-normal">per gram</span></p>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">₹</span>
                        <input type="number" min="0" value={editSilver} onChange={e => setEditSilver(e.target.value)}
                          className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gold-500 outline-none" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-5">
                    <button onClick={handleSaveRates} disabled={savingRates}
                      className="flex-1 bg-gold-500 hover:bg-gold-700 text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors">
                      {savingRates ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                      Save Rates (Manual Override)
                    </button>
                    <button onClick={() => setEditingRates(false)}
                      className="px-4 py-2.5 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;