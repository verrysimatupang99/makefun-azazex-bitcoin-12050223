import type { MarketEvidence } from './evidence.ts';

export interface PriceCall {
  targetPriceUsd: number;
  returnRatio: number;
}

export function derivePriceCall(evidence: MarketEvidence): PriceCall {
  const inputs = [
    evidence.referenceCloseUsd,
    evidence.rolling24hChangePct,
    evidence.flushLowUsd,
    evidence.bounceOffLowPct,
    evidence.analogMedianNext12hPct,
    evidence.invalidationUsd,
  ];

  if (!inputs.every(Number.isFinite)) {
    throw new Error('market evidence contains a non-finite number');
  }

  const evidenceMatchesAnalogStudy =
    Math.abs(evidence.rolling24hChangePct) >= evidence.analogMin24hDropPct &&
    evidence.bounceOffLowPct >= evidence.analogMinBounceOffLowPct;

  if (!evidenceMatchesAnalogStudy) {
    throw new Error('current market evidence does not match the stated analog study');
  }

  const returnRatio = evidence.analogMedianNext12hPct / 100;
  const targetPriceUsd = Math.round(evidence.referenceCloseUsd * (1 + returnRatio));

  if (targetPriceUsd <= 0) {
    throw new Error('derived target price must be positive');
  }

  return { targetPriceUsd, returnRatio };
}
