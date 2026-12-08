import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "DAILY SOLANA SWEEP (25 min, same order daily):",
  "1) NETWORK: Solana Status + Helius RPC health, epoch/slot lag, TPS, median priority fee (Solana Beach/Validators.app); flag if slot lag >150, TPS drops >30% vs 7d median, or median priority fee >3x baseline.",
  "2) MONEY: DefiLlama Solana TVL, stablecoin supply, DEX volume (Raydium/Orca/Jupiter); flag TVL or stablecoin move >5%/24h, DEX volume >2x 7d average.",
  "3) PRICE/STRUCTURE: Birdeye + Jupiter price, funding/open interest on Drift; flag SOL move >6%/24h, funding beyond ±0.05%/8h, OI jump >15%.",
  "4) NEW FLOW: pump.fun/Raydium new pools, Birdeye trending, wallet trackers (Cielo/Solscan) on 10 watch wallets; flag any pool >$100k liquidity in 1h, top-10 holders >40%, mint/freeze authority not revoked, or a watch-wallet buy >$25k.",
  "5) NARRATIVE: X lists (Solana, core devs, 15 ecosystem accounts), governance forums, Agave/Jito GitHub releases; flag only items with a primary-source link.",
  "ROUTING: score each flag 1-3 on size x novelty x urgency; score >=6 = instant Telegram alert with source, number, threshold crossed, and the 'so what' in one line; 3-5 = 08:00 digest; <3 = log only.",
  "DEDUP: hash token+signal+day; the same hash never re-alerts. COOLDOWN: 6h per token, 24h per narrative unless a new threshold is crossed.",
  "CLOSE: write 3 bullets — what changed, what I did, what makes me act tomorrow; no trade without written invalidation or size.",
].join(" ");

if (entry.length < 900 || entry.length > 1400)
  throw new Error(`entry length ${entry.length} outside 900-1400`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
