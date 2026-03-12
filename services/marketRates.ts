/**
 * Market Rates Service
 * 
 * Fetches real-time gold/silver prices from MetalPriceAPI,
 * caches daily results in Firestore (market_rates/today),
 * falls back to last known Firebase data on API failure.
 */
import { db } from './firebase';
import { doc, getDoc, setDoc, Timestamp } from 'firebase/firestore';

// ── Types ───────────────────────────────────────────────────────────────────

export interface DailyMarketRates {
  gold_24k: number;   // ₹ per gram
  gold_22k: number;   // ₹ per gram
  silver: number;     // ₹ per gram
  date: string;       // YYYY-MM-DD
  updated_at: number; // epoch ms
  source: 'api' | 'manual' | 'fallback';
}

// ── Constants ────────────────────────────────────────────────────────────────

const FIRESTORE_DOC = 'market_rates/today';

// Fallback prices (realistic INR values, updated periodically)
const FALLBACK_RATES: Omit<DailyMarketRates, 'date' | 'updated_at'> = {
  gold_24k: 7650,   // ₹ per gram  (≈ ₹76,500/10g)
  gold_22k: 7050,   // ₹ per gram  (≈ ₹70,500/10g)
  silver: 93,        // ₹ per gram  (≈ ₹93,000/1kg)
  source: 'fallback',
};

// ── API Fetch ────────────────────────────────────────────────────────────────

/**
 * Fetches live metal prices from MetalPriceAPI (free tier).
 * Returns prices in INR per gram.
 * Falls back to goldapi.io if primary fails.
 */
async function fetchFromAPI(): Promise<{ gold_24k: number; gold_22k: number; silver: number } | null> {
  const apiKey = import.meta.env.VITE_METAL_API_KEY;

  // ── Try MetalPriceAPI ──
  if (apiKey) {
    try {
      const res = await fetch(
        `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=INR&currencies=XAU,XAG`,
        { signal: AbortSignal.timeout(8000) }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.rates) {
          // API returns 1 INR = X oz of gold.  We need INR per gram.
          // 1 troy oz = 31.1035 grams
          const goldPerOzINR = 1 / data.rates.XAU;   // INR per troy oz
          const silverPerOzINR = 1 / data.rates.XAG;

          const gold24kPerGram = Math.round(goldPerOzINR / 31.1035);
          const gold22kPerGram = Math.round(gold24kPerGram * (22 / 24));
          const silverPerGram = Math.round(silverPerOzINR / 31.1035);

          return { gold_24k: gold24kPerGram, gold_22k: gold22kPerGram, silver: silverPerGram };
        }
      }
    } catch (e) {
      console.warn('MetalPriceAPI fetch failed:', e);
    }
  }

  // ── Try GoldAPI.io as backup ──
  const goldApiKey = import.meta.env.VITE_GOLD_API_KEY;
  if (goldApiKey) {
    try {
      const res = await fetch('https://www.goldapi.io/api/XAU/INR', {
        headers: { 'x-access-token': goldApiKey },
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.price) {
          const gold24kPerGram = Math.round(data.price / 31.1035);
          const gold22kPerGram = Math.round(gold24kPerGram * (22 / 24));

          // Fetch silver separately
          let silverPerGram = FALLBACK_RATES.silver;
          try {
            const silverRes = await fetch('https://www.goldapi.io/api/XAG/INR', {
              headers: { 'x-access-token': goldApiKey },
              signal: AbortSignal.timeout(5000),
            });
            if (silverRes.ok) {
              const silverData = await silverRes.json();
              if (silverData.price) {
                silverPerGram = Math.round(silverData.price / 31.1035);
              }
            }
          } catch { /* use fallback silver */ }

          return { gold_24k: gold24kPerGram, gold_22k: gold22kPerGram, silver: silverPerGram };
        }
      }
    } catch (e) {
      console.warn('GoldAPI fetch failed:', e);
    }
  }

  return null; // All APIs failed
}

// ── Core Service Functions ──────────────────────────────────────────────────

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

/**
 * Get today's market rates.
 * 1. Check Firestore for today's cached rates
 * 2. If stale/missing → fetch from API
 * 3. Save to Firestore
 * 4. On API failure → use last Firestore data or hardcoded fallback
 */
export async function getTodayRates(): Promise<DailyMarketRates> {
  const today = getTodayDate();

  // ── Step 1: Check Firestore ──
  try {
    const docRef = doc(db, 'market_rates', 'today');
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const stored = snap.data() as DailyMarketRates;
      // If it's today's data, return it directly
      if (stored.date === today) {
        return stored;
      }
      // Stale data — try to refresh from API, but keep as fallback
    }
  } catch (e) {
    console.warn('Firestore read failed:', e);
  }

  // ── Step 2: Fetch from API ──
  const apiRates = await fetchFromAPI();

  if (apiRates) {
    const rates: DailyMarketRates = {
      ...apiRates,
      date: today,
      updated_at: Date.now(),
      source: 'api',
    };
    // Save to Firestore
    try {
      await setDoc(doc(db, 'market_rates', 'today'), {
        ...rates,
        updated_at: Timestamp.now(),
      });
    } catch (e) {
      console.warn('Firestore write failed:', e);
    }
    return rates;
  }

  // ── Step 3: API failed — try stale Firestore data ──
  try {
    const docRef = doc(db, 'market_rates', 'today');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const stale = snap.data() as DailyMarketRates;
      console.info('Using stale Firestore rates from:', stale.date);
      return stale;
    }
  } catch { /* ignore */ }

  // ── Step 4: Complete fallback ──
  return {
    ...FALLBACK_RATES,
    date: today,
    updated_at: Date.now(),
  };
}

/**
 * Admin: manually update market rates in Firestore.
 * Sets source = "manual".
 */
export async function adminUpdateRates(
  gold_24k: number,
  gold_22k: number,
  silver: number
): Promise<DailyMarketRates> {
  const rates: DailyMarketRates = {
    gold_24k,
    gold_22k,
    silver,
    date: getTodayDate(),
    updated_at: Date.now(),
    source: 'manual',
  };

  try {
    await setDoc(doc(db, 'market_rates', 'today'), {
      ...rates,
      updated_at: Timestamp.now(),
    });
  } catch (e) {
    console.error('Failed to save admin rates:', e);
    throw new Error('Failed to save rates. Please try again.');
  }

  return rates;
}

/**
 * Force a fresh fetch from the API, bypassing Firestore cache.
 */
export async function refreshRatesFromAPI(): Promise<DailyMarketRates> {
  const apiRates = await fetchFromAPI();
  const today = getTodayDate();

  if (apiRates) {
    const rates: DailyMarketRates = {
      ...apiRates,
      date: today,
      updated_at: Date.now(),
      source: 'api',
    };
    try {
      await setDoc(doc(db, 'market_rates', 'today'), {
        ...rates,
        updated_at: Timestamp.now(),
      });
    } catch { /* ignore write failure */ }
    return rates;
  }

  // If API fails, return current data
  return getTodayRates();
}
