export interface MarketEvidence {
  targetTime: string;
  referenceVenue: string;
  referenceHourUtc: string;
  referenceCloseUsd: number;
  rolling24hChangePct: number;
  flushLowUsd: number;
  bounceOffLowPct: number;
  selloffCatalyst: string;
  analogCount: number;
  analogPositiveCount: number;
  analogSinceYear: number;
  analogMin24hDropPct: number;
  analogMinBounceOffLowPct: number;
  analogMedianNext12hPct: number;
  invalidationUsd: number;
}

export const marketEvidence: MarketEvidence = {
  targetTime: '21:00 WIB (14:00 UTC) 5 Dec 2026',
  referenceVenue: 'Binance',
  referenceHourUtc: '02:00Z',
  referenceCloseUsd: 43_370,
  rolling24hChangePct: -17.5,
  flushLowUsd: 42_000,
  bounceOffLowPct: 3.3,
  selloffCatalyst: 'Quantum fear, not an exploit,',
  analogCount: 10,
  analogPositiveCount: 9,
  analogSinceYear: 2024,
  analogMin24hDropPct: 8,
  analogMinBounceOffLowPct: 2,
  analogMedianNext12hPct: 1.2,
  invalidationUsd: 42_000,
};

export const evidenceProvenance = [
  'Binance spot BTCUSDT hourly kline opened 2026-12-05 01:00 UTC and closed at the 02:00 boundary: close 43,370.26; rolling 24h close-to-close change -17.46%; 24h low 42,000.00',
  'News evidence around the 2026-12-04 cryptography selloff: public reporting described quantum-computing fear and no demonstrated attack on Bitcoin cryptography',
  'Event study: non-overlapping hourly Binance closes since 2024-01-01 with rolling 24h return <= -8% and close >= 2% above the rolling 24h low; 9 of 10 were higher 12 hours later, median next-12h return +1.2218%',
] as const;
