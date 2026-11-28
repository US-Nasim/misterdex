// Where a token trades now, and the state the programs read for it: market
// kind, pause, fee rates and reserves, straight from the accounts.
//
//   node sdk/ts/examples/state.ts <rpc-url> <localnet|devnet> <mint>
import { address, createSolanaRpc } from "@solana/kit";
import { kitFetcher, loadMarket, pauseState, PROGRAMS, type Network } from "../src/index.ts";

const [url, net, mintStr] = process.argv.slice(2);
if (!mintStr) throw new Error("usage: state.ts <rpc-url> <localnet|devnet> <mint>");
const network = net as Network;
const rpc = createSolanaRpc(url);
const m = await loadMarket(kitFetcher(rpc), PROGRAMS[network as "localnet" | "devnet"], network, address(mintStr));
const now = BigInt(Math.floor(Date.now() / 1000));
console.log(
  JSON.stringify(
    {
      market: m.kind,
      tokenProgram: m.tokenProgram,
      supply: m.supply,
      pause: pauseState(m.global, now),
      curve: m.curve,
      pool: m.pool,
      poolFees: { mode: m.global.poolFeeMode, platformBps: m.global.poolPlatformFeeBps, creatorBps: m.global.poolCreatorFeeBps },
    },
    (_, v) => (typeof v === "bigint" ? v.toString() : v),
    2,
  ),
);
