const ENTRY =
  "Bitcoin $39,214 at the Binance BTC/USDT daily close on 7 December. Friday's $40,833 low breaks as the bounce to $43,718 runs out of buyers and forced selling resumes into the close.";

if (ENTRY.length > 240) {
  throw new Error(`Entry is ${ENTRY.length} chars, exceeds 240-char limit`);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
