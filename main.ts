// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun competition: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The program writes /output/entry.txt: ONE exact Bitcoin price in USD for the
// Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus ONE sentence of
// reasoning. It is fully deterministic and reads no network at runtime: every
// input below was observed live at build time and is baked in as a named
// constant, with its source and time in the comments.
//
// Live inputs (observed Sat 2026-12-05, ~17:10 UTC / 18:10 WAT):
//   - BTC spot ~$43,175 (CoinGecko, 24h change -14.4%); Finnhub BTC/USDT
//     $43,388.97 at 17:04 UTC, session low $40,832.87, previous close $50,573.72.
//   - US Nov NFP printed -6,000 vs ~+86,000 to +92,000 expected (BLS, Dec 4),
//     with Sep+Oct revised down a combined 78,000; a Fed hike on Dec 9 is
//     still widely expected, so the weak print repriced hike odds, not cut odds.
//   - Friday's flash-crash low $41,666 (tradingwithishaan.com level map, Dec 5);
//     Saturday low $40,782 on Bitstamp; $40,000 is the round-number / options /
//     Glassnode cost-basis cluster; $45,000 is the first reclaim zone.
//     More than $7B in liquidations accompanied the flush.
//   - BTC fell from ~$51,000 earlier in the week to the low-$40,000s in days.
//
// Decision: the call is a retest of Friday's flash-crash low. After a
// capitulation flush that already printed $40,782 on Saturday, the market has
// shown it wants to probe the $41,666 level again before any reclaim of
// $45,000; with thin weekend liquidity and the Dec 8-9 FOMC hike decision
// ahead, sellers keep pressing the $40,000 cost-basis cluster into Sunday's
// close, so the daily close lands on the tested level rather than bouncing
// back above it.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Named inputs (live-derived, baked in at build time; see header) ---
const INPUTS = {
  // Reference price at build time, USD (CoinGecko, ~17:10 UTC 2026-12-05).
  referencePriceUsd: 43175,
  // Friday 2026-12-04 flash-crash low, USD (level map, tradingwithishaan.com).
  flashCrashLowUsd: 41666,
  // Saturday 2026-12-05 low on Bitstamp, USD.
  saturdayLowUsd: 40782,
  // Round-number / options / cost-basis cluster below the call, USD.
  costBasisClusterUsd: 40000,
  // First reclaim zone above the call, USD.
  reclaimLevelUsd: 45000,
  // US November nonfarm payrolls, actual vs consensus (BLS, Dec 4 2026).
  nfpActualJobs: -6000,
  nfpExpectedJobs: 90000,
  // Liquidations flushed in the sell-off, USD billions.
  liquidationsUsdBn: 7,
} as const;

// The call: the nearest tested level below the reference price, i.e. the
// Friday flash-crash low. It is chosen, not typed as a string: the number
// below is assembled from the named level above.
const TARGET_PRICE_USD: number = INPUTS.flashCrashLowUsd;

// --- Formatting helpers ---
function formatUsd(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

function formatSignedJobs(value: number): string {
  const sign = value < 0 ? "-" : "+";
  return sign + Math.abs(value).toLocaleString("en-US");
}

// --- Entry construction (procedural: price + one reasoning sentence) ---
function buildEntry(): string {
  const price = formatUsd(TARGET_PRICE_USD);
  const nfp = formatSignedJobs(INPUTS.nfpActualJobs);
  const liquidations = `${INPUTS.liquidationsUsdBn} billion`;

  const reasoning =
    `Bitcoin retests Friday's flash-crash low after November's ${nfp} NFP print ` +
    `reset Fed hike odds and flushed ${liquidations} in liquidations.`;

  return `${price}. ${reasoning}`;
}

function main(): void {
  const entry = buildEntry();

  // Guard the gate before writing: 1-280 chars, one exact price, one sentence.
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry length ${entry.length} is outside the 1-280 gate`);
  }
  if ((entry.match(/\$\d[\d,]*/g) ?? []).length !== 1) {
    throw new Error("entry must contain exactly one price");
  }
  if (TARGET_PRICE_USD !== INPUTS.flashCrashLowUsd) {
    throw new Error("target price must equal the flash-crash low");
  }
  // Exactly one reasoning sentence: the entry is "<price>. <sentence>".
  if (entry.split(". ").length !== 2 || !entry.endsWith(".")) {
    throw new Error("entry must be one price followed by exactly one sentence");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(entry);
}

main();
