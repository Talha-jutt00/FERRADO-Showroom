export type MarketRegion = 'PK' | 'INTL';
export type CurrencyCode = 'PKR' | 'USD';

export interface MarketConfig {
  id: MarketRegion;
  label: string;
  shortLabel: string;
  currency: CurrencyCode;
  locale: string;
  dialingCode: string;
  phonePlaceholder: string;
  phonePatternHint: string;
  pricingBasisLabel: string;
  pricingDisclaimer: string;
  showroomStatusLabel: string;
}

export interface ExchangeRateSnapshot {
  base: 'USD';
  pkrPerUsd: number;
  updatedAt: string;
  source: string;
}

export const CONFIGURED_PRICE_DATE = '2026-12-14';

export const MARKET_CONFIGS: Record<MarketRegion, MarketConfig> = {
  PK: {
    id: 'PK',
    label: 'Pakistan',
    shortLabel: 'PK · PKR',
    currency: 'PKR',
    locale: 'en-PK',
    dialingCode: '+92',
    phonePlaceholder: '+92 300 0000000',
    phonePatternHint: 'Pakistan mobile or landline format (e.g. +92 300 1234567 or 0300 1234567)',
    pricingBasisLabel: 'Configured Pakistan Showroom Price (PKR)',
    pricingDisclaimer:
      'Displayed PKR figures reflect configured showroom valuation schedules for Pakistan (inclusive of standard local allocation benchmarks; final duties, withholding taxes, and provincial registration vary by chassis and buyer filer status).',
    showroomStatusLabel: 'Lahore · Islamabad · Karachi Concierge',
  },
  INTL: {
    id: 'INTL',
    label: 'International',
    shortLabel: 'INTL · USD',
    currency: 'USD',
    locale: 'en-US',
    dialingCode: '+1 / +44 / +971',
    phonePlaceholder: '+971 50 000 0000',
    phonePatternHint: 'International E.164 format with country code (e.g. +44, +971, +1, +41)',
    pricingBasisLabel: 'Configured International Showroom Price (USD)',
    pricingDisclaimer:
      'Displayed USD figures reflect configured international ex-showroom valuations. Cross-border shipping, export documentation, import duties, and local homologation require separate verified commercial agreement.',
    showroomStatusLabel: 'Dubai · Geneva · London Allocation Desk',
  },
};

export const INTERNATIONAL_COUNTRIES = [
  'United Arab Emirates',
  'United Kingdom',
  'Switzerland',
  'United States',
  'Saudi Arabia',
  'Qatar',
  'Germany',
  'Singapore',
  'Canada',
  'Australia',
] as const;

export const PAKISTAN_CITIES = [
  'Lahore',
  'Islamabad',
  'Karachi',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
] as const;

/**
 * Formats an exact price in Pakistani Rupees using en-PK grouping,
 * with an optional South Asian Crore/Lakh summary for large luxury sums.
 */
export function formatPKR(amount: number): string {
  const formatted = new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `PKR ${formatted}`;
}

export function formatPKRCompact(amount: number): string {
  if (amount >= 10_000_000) {
    const crores = amount / 10_000_000;
    return `PKR ${crores.toFixed(crores >= 100 ? 1 : 2)} Crore`;
  }
  if (amount >= 100_000) {
    const lacs = amount / 100_000;
    return `PKR ${lacs.toFixed(1)} Lac`;
  }
  return formatPKR(amount);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatMarketPrice(
  pricePKR: number,
  priceUSD: number,
  market: MarketRegion,
  referenceRate?: ExchangeRateSnapshot | null,
  useReferenceConversion = false
): { primary: string; secondary: string; basisNote: string } {
  if (market === 'PK') {
    if (useReferenceConversion && referenceRate) {
      const converted = priceUSD * referenceRate.pkrPerUsd;
      return {
        primary: formatPKR(converted),
        secondary: `${formatPKRCompact(converted)} · FX ref from ${formatUSD(priceUSD)}`,
        basisNote: `Reference FX (${referenceRate.source}, updated ${referenceRate.updatedAt})`,
      };
    }
    return {
      primary: formatPKR(pricePKR),
      secondary: formatPKRCompact(pricePKR),
      basisNote: `Configured PKR Showroom Valuation (${CONFIGURED_PRICE_DATE})`,
    };
  }

  if (useReferenceConversion && referenceRate && referenceRate.pkrPerUsd > 0) {
    return {
      primary: formatUSD(priceUSD),
      secondary: `Configured EX-Showroom · FX ref 1 USD = ${referenceRate.pkrPerUsd.toFixed(2)} PKR`,
      basisNote: `Configured USD Valuation · FX ref updated ${referenceRate.updatedAt}`,
    };
  }

  return {
    primary: formatUSD(priceUSD),
    secondary: 'Configured International Valuation',
    basisNote: `Configured USD Showroom Valuation (${CONFIGURED_PRICE_DATE})`,
  };
}

/**
 * Fetches live USD/PKR reference exchange rate from open.er-api.com when requested.
 * Never invents rates if network is offline or API fails; returns null cleanly.
 */
export async function fetchReferenceExchangeRate(
  signal?: AbortSignal
): Promise<ExchangeRateSnapshot | null> {
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      result?: string;
      time_last_update_utc?: string;
      rates?: Record<string, number>;
    };
    const pkr = data?.rates?.PKR;
    if (data?.result !== 'success' || typeof pkr !== 'number' || !Number.isFinite(pkr)) {
      return null;
    }
    const parsedDate = data.time_last_update_utc
      ? new Date(data.time_last_update_utc).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    return {
      base: 'USD',
      pkrPerUsd: pkr,
      updatedAt: parsedDate,
      source: 'ExchangeRate-API (open.er-api.com)',
    };
  } catch {
    return null;
  }
}
