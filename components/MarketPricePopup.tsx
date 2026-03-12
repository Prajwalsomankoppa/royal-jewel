/**
 * MarketPricePopup — Elegant popup showing today's gold & silver rates.
 * Appears on website load, fetches from Firestore/API via useMarketRates hook.
 */
import React, { useState } from 'react';
import { X, TrendingUp, RefreshCw, Loader2 } from 'lucide-react';
import { useMarketRates } from '../hooks/useMarketRates';

const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

interface MarketPricePopupProps {
  onClose: () => void;
}

const MarketPricePopup: React.FC<MarketPricePopupProps> = ({ onClose }) => {
  const { rates, loading, error, refresh } = useMarketRates();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const sourceLabel = rates?.source === 'api' ? 'Live' : rates?.source === 'manual' ? 'Admin Set' : 'Estimated';
  const sourceBadgeClass = rates?.source === 'api'
    ? 'bg-green-500/20 text-green-400'
    : rates?.source === 'manual'
      ? 'bg-blue-500/20 text-blue-400'
      : 'bg-yellow-500/20 text-yellow-400';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-gold-200 relative"
        style={{ animation: 'slideUp 0.4s ease-out' }}>

        {/* ── Header ── */}
        <div className="bg-deep-900 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500 rounded-full opacity-10 -mr-10 -mt-10"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <h3 className="text-white font-serif font-bold text-xl flex items-center gap-2">
                <TrendingUp className="text-gold-500" size={24} />
                Today's Market Price
              </h3>
              {rates && (
                <p className="text-gray-400 text-sm mt-1 flex items-center gap-2">
                  {formatDate(rates.date)}
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${sourceBadgeClass}`}>
                    {rates.source === 'api' && <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>}
                    {sourceLabel}
                  </span>
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                disabled={refreshing || loading}
                className="text-gray-400 hover:text-white transition-colors bg-white/10 p-1.5 rounded-full hover:bg-white/20 disabled:opacity-50"
                title="Refresh from API"
              >
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors bg-white/10 p-1 rounded-full hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="p-6">
          {loading && !rates ? (
            <div className="flex items-center justify-center py-12 gap-3 text-gray-400">
              <Loader2 size={24} className="animate-spin" />
              <span className="text-sm">Fetching latest prices...</span>
            </div>
          ) : error && !rates ? (
            <div className="text-center py-8">
              <p className="text-red-500 text-sm mb-3">{error}</p>
              <button onClick={handleRefresh} className="text-gold-700 font-medium text-sm underline">Try Again</button>
            </div>
          ) : rates ? (
            <div className="space-y-0">
              {/* Gold 24K */}
              <div className="flex items-center justify-between py-4 border-b border-gray-100 group hover:bg-gold-50/30 px-2 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center">
                    <span className="text-lg">🥇</span>
                  </div>
                  <div>
                    <p className="font-bold text-deep-900">24K Gold</p>
                    <p className="text-[11px] text-gray-400">Pure Gold (999)</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl text-deep-900">{fmt(rates.gold_24k)}</p>
                  <p className="text-[11px] text-gray-400">per gram</p>
                </div>
              </div>

              {/* Gold 22K */}
              <div className="flex items-center justify-between py-4 border-b border-gray-100 group hover:bg-gold-50/30 px-2 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                    <span className="text-lg">✨</span>
                  </div>
                  <div>
                    <p className="font-bold text-deep-900">22K Gold</p>
                    <p className="text-[11px] text-gray-400">Jewellery Gold (916)</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl text-deep-900">{fmt(rates.gold_22k)}</p>
                  <p className="text-[11px] text-gray-400">per gram</p>
                </div>
              </div>

              {/* Silver */}
              <div className="flex items-center justify-between py-4 group hover:bg-gray-50 px-2 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <span className="text-lg">🥈</span>
                  </div>
                  <div>
                    <p className="font-bold text-deep-900">Silver</p>
                    <p className="text-[11px] text-gray-400">Pure Silver (999)</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl text-deep-900">{fmt(rates.silver)}</p>
                  <p className="text-[11px] text-gray-400">per gram</p>
                </div>
              </div>
            </div>
          ) : null}

          <p className="text-center text-[10px] text-gray-400 mt-5">
            *Rates are indicative and subject to market fluctuations. Updated daily.
          </p>
        </div>
      </div>

      {/* Inline animations */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default MarketPricePopup;
