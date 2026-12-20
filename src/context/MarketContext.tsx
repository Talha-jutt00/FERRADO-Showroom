import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  type ExchangeRateSnapshot,
  type MarketConfig,
  type MarketRegion,
  MARKET_CONFIGS,
  fetchReferenceExchangeRate,
  formatMarketPrice,
} from '../config/currency';

interface MarketContextValue {
  market: MarketRegion;
  config: MarketConfig;
  country: string;
  setMarket: (market: MarketRegion) => void;
  setCountry: (country: string) => void;
  exchangeRate: ExchangeRateSnapshot | null;
  rateStatus: 'idle' | 'loading' | 'loaded' | 'unavailable';
  useReferenceFx: boolean;
  setUseReferenceFx: (val: boolean) => void;
  refreshExchangeRate: () => Promise<void>;
  formatVehiclePrice: (pricePKR: number, priceUSD: number) => {
    primary: string;
    secondary: string;
    basisNote: string;
  };
}

const MarketContext = createContext<MarketContextValue | null>(null);

const STORAGE_MARKET_KEY = 'ferrado_market_region';
const STORAGE_COUNTRY_KEY = 'ferrado_market_country';

export const MarketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [market, setMarketState] = useState<MarketRegion>(() => {
    if (typeof window === 'undefined') return 'PK';
    const saved = window.localStorage.getItem(STORAGE_MARKET_KEY);
    return saved === 'INTL' ? 'INTL' : 'PK';
  });

  const [country, setCountryState] = useState<string>(() => {
    if (typeof window === 'undefined') return 'Pakistan';
    const saved = window.localStorage.getItem(STORAGE_COUNTRY_KEY);
    return saved || 'Pakistan';
  });

  const [exchangeRate, setExchangeRate] = useState<ExchangeRateSnapshot | null>(null);
  const [rateStatus, setRateStatus] = useState<'idle' | 'loading' | 'loaded' | 'unavailable'>('idle');
  const [useReferenceFx, setUseReferenceFx] = useState(false);

  const setMarket = useCallback((next: MarketRegion) => {
    setMarketState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_MARKET_KEY, next);
    }
    if (next === 'PK') {
      setCountryState('Pakistan');
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_COUNTRY_KEY, 'Pakistan');
      }
    } else {
      setCountryState((prev) => {
        const nextCountry = prev === 'Pakistan' ? 'United Arab Emirates' : prev;
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(STORAGE_COUNTRY_KEY, nextCountry);
        }
        return nextCountry;
      });
    }
  }, []);

  const setCountry = useCallback((nextCountry: string) => {
    setCountryState(nextCountry);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_COUNTRY_KEY, nextCountry);
    }
    if (nextCountry === 'Pakistan') {
      setMarketState('PK');
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_MARKET_KEY, 'PK');
      }
    } else {
      setMarketState('INTL');
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_MARKET_KEY, 'INTL');
      }
    }
  }, []);

  const refreshExchangeRate = useCallback(async () => {
    setRateStatus('loading');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const rate = await fetchReferenceExchangeRate(controller.signal);
    window.clearTimeout(timer);
    if (rate) {
      setExchangeRate(rate);
      setRateStatus('loaded');
    } else {
      setRateStatus('unavailable');
    }
  }, []);

  useEffect(() => {
    if (useReferenceFx && rateStatus === 'idle') {
      void refreshExchangeRate();
    }
  }, [useReferenceFx, rateStatus, refreshExchangeRate]);

  const formatVehiclePrice = useCallback(
    (pricePKR: number, priceUSD: number) =>
      formatMarketPrice(pricePKR, priceUSD, market, exchangeRate, useReferenceFx),
    [market, exchangeRate, useReferenceFx]
  );

  const value = useMemo<MarketContextValue>(
    () => ({
      market,
      config: MARKET_CONFIGS[market],
      country,
      setMarket,
      setCountry,
      exchangeRate,
      rateStatus,
      useReferenceFx,
      setUseReferenceFx,
      refreshExchangeRate,
      formatVehiclePrice,
    }),
    [
      market,
      country,
      setMarket,
      setCountry,
      exchangeRate,
      rateStatus,
      useReferenceFx,
      refreshExchangeRate,
      formatVehiclePrice,
    ]
  );

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
};

export function useMarket(): MarketContextValue {
  const ctx = useContext(MarketContext);
  if (!ctx) {
    throw new Error('useMarket must be used within a MarketProvider');
  }
  return ctx;
}
