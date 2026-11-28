// Read-only dry run: build one trade with your own amount and limit and let
// the deployed programs execute it in simulation (no signature, no state
// change, nothing spent). Prints whether the programs accept it, the program
// error by name if not, and the trader's token and SOL changes: the exact
// result of the trade at the current state.
//
//   node sdk/ts/examples/simulate.ts <rpc-url> <localnet|devnet> <mint> <buy|buyExact|sell> <amount> <limit> <trader-address>
//
//   buy       <amount> lamports in (fees included), at least <limit> tokens out
//   buyExact  exactly <amount> tokens, at most <limit> lamports in
//   sell      <amount> tokens in, at least <limit> lamports out
// Token amounts are in base units (6 decimals). The trader must hold enough
// SOL on that network for the trade; nothing is spent.
import { address, createSolanaRpc } from "@solana/kit";
import { computeUnitLimitIx, kitFetcher, loadMarket, PROGRAMS, simulate, TRADE_COMPUTE_UNITS, tradeIx, type Network, type TradeKind } from "../src/index.ts";

const [url, net, mintStr, kind, amount, limit, traderStr] = process.argv.slice(2);
if (!traderStr || !["buy", "buyExact", "sell"].includes(kind)) {
  throw new Error("usage: simulate.ts <rpc-url> <localnet|devnet> <mint> <buy|buyExact|sell> <amount> <limit> <trader-address>");
}
const network = net as Network;
const programs = PROGRAMS[network as "localnet" | "devnet"];
const rpc = createSolanaRpc(url);
const trader = address(traderStr);
const m = await loadMarket(kitFetcher(rpc), programs, network, address(mintStr));
const ix = await tradeIx(programs, m, trader, kind as TradeKind, BigInt(amount), BigInt(limit));
const sim = await simulate(rpc, m, trader, [computeUnitLimitIx(TRADE_COMPUTE_UNITS), ix]);
console.log(JSON.stringify({ market: m.kind, ...sim, logs: sim.accepted ? undefined : sim.logs }, (_, v) => (typeof v === "bigint" ? v.toString() : v), 2));
