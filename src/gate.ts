export interface GateReport {
  characters: number;
  utf8Bytes: number;
}

export function inspectEntryText(text: string): GateReport {
  return {
    characters: [...text].length,
    utf8Bytes: Buffer.byteLength(text, 'utf8'),
  };
}

export function assertValidEntryText(text: string): GateReport {
  const report = inspectEntryText(text);

  if (report.characters === 0 || !text.trim()) {
    throw new Error('entry.txt must not be empty or whitespace-only');
  }
  if (report.characters > 280) {
    throw new Error(`entry.txt has ${report.characters} characters; the gate allows at most 280`);
  }
  if (report.utf8Bytes !== report.characters) {
    throw new Error('entry.txt must stay ASCII so character count and byte count agree');
  }
  if (!text.startsWith('BTC/USD $')) {
    throw new Error('entry.txt must open with an explicit BTC/USD price call');
  }
  if (!text.includes('21:00 WIB (14:00 UTC) 5 Dec 2026')) {
    throw new Error('entry.txt must state the exact target hour');
  }
  if (!text.includes('voids.')) {
    throw new Error('entry.txt must state its invalidation condition');
  }

  return report;
}
