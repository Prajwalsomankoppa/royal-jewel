/**
 * useMarketRates — React hook for consuming daily market prices.
 * 
 * Loads rates from Firestore on mount (with API refresh if stale),
 * exposes loading/error states, admin update, and manual refresh.
 */
import { useState, useEffect, useCallback } from 'react';
import {
  getTodayRates,
  refreshRatesFromAPI,
  adminUpdateRates,
  DailyMarketRates,
} from '../services/marketRates';

interface UseMarketRatesReturn {
  rates: DailyMarketRates | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  adminSave: (gold_24k: number, gold_22k: number, silver: number) => Promise<void>;
}

export function useMarketRates(): UseMarketRatesReturn {
  const [rates, setRates] = useState<DailyMarketRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial load
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getTodayRates();
        if (!cancelled) setRates(data);
      } catch (e: any) {
        if (!cancelled) setError(e.message || 'Failed to load market rates');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Manual refresh (force API fetch)
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await refreshRatesFromAPI();
      setRates(data);
    } catch (e: any) {
      setError(e.message || 'Failed to refresh rates');
    } finally {
      setLoading(false);
    }
  }, []);

  // Admin manual save
  const adminSave = useCallback(async (gold_24k: number, gold_22k: number, silver: number) => {
    try {
      const data = await adminUpdateRates(gold_24k, gold_22k, silver);
      setRates(data);
    } catch (e: any) {
      throw e;
    }
  }, []);

  return { rates, loading, error, refresh, adminSave };
}
