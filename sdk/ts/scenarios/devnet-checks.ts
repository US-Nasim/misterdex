// Read-only checks of rules the programs promise, run by the deployed
// programs themselves in simulation. Nothing is signed, sent or spent, so it
// is safe on the shared devnet.
//
//   node sdk/ts/scenarios/devnet-checks.ts <rpc-url> <localnet|devnet> <mint> <trader-address>
//
// The trader is any address you control with about 0.02 SOL on that network
// (the simulation checks the balance; nothing is spent). With buys open:
//   1. a buy below the 0.001 SOL minimum is refused (BelowMinimumBuy);
//   2. a 0.01 SOL buy with no limit is accepted and gives N > 0 tokens;
//   3. the same buy demanding N + 1 tokens is refused (Slippage);
//   4. buying exactly N tokens for at most 0.005 SOL is refused (Slippage);
//   5. a 0.01 SOL buy and a sell of its N tokens in one transaction are accepted;
//   6. the same pair, with the sell demanding the 0.01 SOL back, is refused
//      (Slippage on the sell): a round trip cannot return what it spent.
// With buys paused, every buy must be refused (BuysPaused or FullStop).
// Each check reads the state anew; a trade by someone else in between can
// change N, so rerun once before reporting a failure.
import { address, createSolanaRpc, type Instruction } from "@solana/kit";
import { computeUnitLimitIx, kitFetcher, loadMarket, MIN_BUY_LAMPORTS, pauseState, PROGRAMS, simulate, THROUGH_COMPUTE_UNITS, tradeIx, type Network, type Simulation, type TradeKind } from "../src/index.ts";

const [url, net, mintStr, traderStr] = process.argv.slice(2);
if (!traderStr) throw new Error("usage: devnet-checks.ts <rpc-url> <localnet|devnet> <mint> <trader-address>");
const network = net as Network;
const programs = PROGRAMS[network as "localnet" | "devnet"];
const rpc = createSolanaRpc(url);
const trader = address(traderStr);
const m = await loadMarket(kitFetcher(rpc), programs, network, address(mintStr));
const BUY = 10_000_000n;

// The public devnet RPC limits request rates: pause between checks.
const PAUSE_MS = 2_000;
const run = async (...trades: [TradeKind, bigint, bigint][]): Promise<Simulation> => {
  await new Promise((r) => setTimeout(r, PAUSE_MS));
  const ixs: Instruction[] = [computeUnitLimitIx(THROUGH_COMPUTE_UNITS)];
  for (const [kind, amount, limit] of trades) ixs.push(await tradeIx(programs, m, trader, kind, amount, limit));
  return simulate(rpc, m, trader, ixs);
};

const results: { check: string; expected: string; got: string; pass: boolean }[] = [];
const got = (s: Simulation) => (s.accepted ? `accepted, tokens ${s.tokensChange}` : `refused: ${s.error} (instruction ${s.failedInstruction})`);
const expectRefused = (check: string, s: Simulation, names: string[], at?: number) =>
  results.push({ check, expected: `refused: ${names.join(" or ")}`, got: got(s), pass: !s.accepted && names.includes(s.error ?? "") && (at === undefined || s.failedInstruction === at) });

console.log(`market: ${m.kind}, token program ${m.tokenProgram}`);
if (m.kind === "awaiting-migration") {
  expectRefused("a buy on a full curve", await run(["buy", BUY, 0n]), ["CurveComplete"]);
} else if (!pauseState(m.global, BigInt(Math.floor(Date.now() / 1000))).buysOpen) {
  expectRefused("a buy while buys are paused", await run(["buy", BUY, 0n]), ["BuysPaused", "FullStop"]);
} else {
  expectRefused("1. buy below the minimum", await run(["buy", MIN_BUY_LAMPORTS - 1n, 0n]), ["BelowMinimumBuy"]);
  const buy = await run(["buy", BUY, 0n]);
  const n = buy.tokensChange ?? 0n;
  results.push({ check: "2. 0.01 SOL buy, no limit", expected: "accepted, tokens > 0", got: got(buy), pass: buy.accepted && n > 0n });
  if (buy.accepted && n > 0n) {
    expectRefused("3. same buy demanding N + 1 tokens", await run(["buy", BUY, n + 1n]), ["Slippage"]);
    expectRefused("4. exactly N tokens for at most 0.005 SOL", await run(["buyExact", n, BUY / 2n]), ["Slippage"]);
    const pair = await run(["buy", BUY, 0n], ["sell", n, 0n]);
    results.push({ check: "5. buy then sell the N tokens", expected: "accepted, tokens 0", got: got(pair), pass: pair.accepted && pair.tokensChange === 0n });
    expectRefused("6. buy then sell demanding 0.01 SOL back", await run(["buy", BUY, 0n], ["sell", n, BUY]), ["Slippage"], 2);
  }
}
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.check}\n      expected ${r.expected}; got ${r.got}`);
process.exitCode = results.every((r) => r.pass) ? 0 : 1;
