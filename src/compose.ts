import type { MarketEvidence } from './evidence.ts';
import type { PriceCall } from './model.ts';

const wholeUsd = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

function signedPercent(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

function compactUsd(value: number): string {
  return value % 1_000 === 0 ? `$${value / 1_000}k` : `$${wholeUsd.format(value)}`;
}

export function composeForecast(evidence: MarketEvidence, call: PriceCall): string {
  const target = `$${wholeUsd.format(call.targetPriceUsd)}`;
  const referenceClose = `$${wholeUsd.format(evidence.referenceCloseUsd)}`;
  const flushLow = compactUsd(evidence.flushLowUsd);
  const invalidation = compactUsd(evidence.invalidationUsd);
  const factor = (1 + call.returnRatio).toFixed(3);
  const referenceClosePlain = wholeUsd.format(evidence.referenceCloseUsd);

  return `BTC/USD ${target} at ${evidence.targetTime}. ${evidence.selloffCatalyst} drove a ${signedPercent(evidence.rolling24hChangePct)}/24h flush; ${evidence.referenceVenue} printed ${referenceClose} at ${evidence.referenceHourUtc}, ${signedPercent(evidence.bounceOffLowPct)} off ${flushLow}. ${evidence.analogCount} cases since ${evidence.analogSinceYear} (>=${evidence.analogMin24hDropPct}% down, >=${evidence.analogMinBounceOffLowPct}% off low): ${evidence.analogPositiveCount}/${evidence.analogCount} up, median ${signedPercent(evidence.analogMedianNext12hPct)} next 12h; ${referenceClosePlain}*${factor}=${target}. Below ${invalidation} voids.`;
}
