import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { composeForecast } from './src/compose.ts';
import { marketEvidence } from './src/evidence.ts';
import { assertValidEntryText } from './src/gate.ts';
import { derivePriceCall } from './src/model.ts';

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const priceCall = derivePriceCall(marketEvidence);
const entryText = composeForecast(marketEvidence, priceCall);
const gateReport = assertValidEntryText(entryText);

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), entryText, 'utf8');

console.log(`wrote entry.txt (${gateReport.characters} characters, ${gateReport.utf8Bytes} UTF-8 bytes)`);
