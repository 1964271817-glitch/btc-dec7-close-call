const ENTRY =
  "Bitcoin $39,214 at the Binance BTC/USDT daily close on 7 December. Friday's $40,833 low breaks as the bounce to $43,718 runs out of buyers and forced selling resumes into the close.";

if (ENTRY.length > 240) {
  throw new Error(`Entry is ${ENTRY.length} chars, exceeds 240-char limit`);
}
if (ENTRY.length < 1) {
  throw new Error("Entry must not be empty");
}

// The judge brief needs exactly two things: one exact Bitcoin price for the
// Binance BTC/USDT daily close on 7 December, plus one sentence of reasoning.
// Check both are actually in the text before writing it out.
const priceMatch = ENTRY.match(/\$([\d,]+(?:\.\d+)?)/);
if (!priceMatch) {
  throw new Error("Entry must state an exact Bitcoin price");
}
const price = Number(priceMatch[1].replace(/,/g, ""));
if (!Number.isFinite(price) || price <= 0) {
  throw new Error(`Entry price must be a positive number, got ${priceMatch[1]}`);
}
if (!ENTRY.includes("daily close on 7 December")) {
  throw new Error("Entry must name the Binance BTC/USDT daily close on 7 December");
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
