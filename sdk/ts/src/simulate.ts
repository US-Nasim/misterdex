// Exact results without a quote engine: the deployed programs run the trade
// themselves in simulation at the current state (`simulateTransaction` with
// `sigVerify: false`: no signature, no state change, nothing spent). The
// result holds for that state only: another trade in between changes it, and
// the program always applies the trader's own limit.

import {
  getBase64EncodedWireTransaction,
  getTransactionDecoder,
  type Address,
  type Base64EncodedWireTransaction,
  type GetBalanceApi,
  type GetLatestBlockhashApi,
  type GetMultipleAccountsApi,
  type Instruction,
  type Rpc,
  type SimulateTransactionApi,
} from "@solana/kit";
import { tokenAccountAmount } from "./accounts.ts";
import { type Programs } from "./constants.ts";
import { programErrorName } from "./errors.ts";
import { curveTradeIx, poolTradeIx } from "./instructions.ts";
import { kitFetcher, MarketError, type Market } from "./market.ts";
import { ataAddress } from "./pda.ts";
import { buildTransaction } from "./tx.ts";

export type SimulationRpc = Rpc<GetBalanceApi & GetLatestBlockhashApi & GetMultipleAccountsApi & SimulateTransactionApi>;

/// `buy`: `amount` lamports in (fees included), at least `limit` tokens out.
/// `buyExact`: exactly `amount` tokens, at most `limit` lamports in.
/// `sell`: `amount` tokens in, at least `limit` lamports out.
/// Token amounts are in base units (6 decimals).
export type TradeKind = "buy" | "buyExact" | "sell";

/// The trade instruction for the venue where the token trades now.
export async function tradeIx(programs: Programs, m: Market, trader: Address, kind: TradeKind, amount: bigint, limit: bigint): Promise<Instruction> {
  if (m.kind === "awaiting-migration") throw new MarketError("CurveComplete", "the curve is full: send migrate first");
  const base = { programs, trader, mint: m.mint, tokenProgram: m.tokenProgram, amount, limit };
  if (m.kind === "curve") return curveTradeIx({ ...base, kind: kind === "buyExact" ? "buyExactTokens" : kind });
  return poolTradeIx({ ...base, kind: kind === "buyExact" ? "buyExactOut" : kind });
}

export type Simulation = {
  accepted: boolean;
  /// Program error name (`Slippage`, `BelowMinimumBuy`, …) or the raw error.
  error: string | null;
  /// Index of the failing instruction, if any.
  failedInstruction: number | null;
  unitsConsumed: bigint | null;
  /// Change of the trader's token balance (null when the simulation failed).
  tokensChange: bigint | null;
  /// Change of the trader's SOL, in lamports: trades, a new token account's rent and the network fee.
  lamportsChange: bigint | null;
  logs: readonly string[];
};

const big = (v: unknown): bigint | null => (typeof v === "bigint" ? v : typeof v === "number" ? BigInt(v) : null);

/// Simulates `ixs` in one transaction paid by `trader` (who must hold enough
/// SOL on that network; nothing is spent) and reports the trader's balance changes.
export async function simulate(rpc: SimulationRpc, m: Pick<Market, "mint" | "tokenProgram">, trader: Address, ixs: Instruction[]): Promise<Simulation> {
  const ata = await ataAddress(trader, m.mint, m.tokenProgram);
  const [tokenBefore] = await kitFetcher(rpc)([ata]);
  const { value: lamportsBefore } = await rpc.getBalance(trader).send();
  const { value: bh } = await rpc.getLatestBlockhash().send();
  const tx = getTransactionDecoder().decode(buildTransaction(trader, bh, ixs));
  const { value } = await rpc
    .simulateTransaction(getBase64EncodedWireTransaction(tx) as Base64EncodedWireTransaction, {
      encoding: "base64",
      sigVerify: false,
      replaceRecentBlockhash: true,
      accounts: { addresses: [ata, trader], encoding: "base64" },
    })
    .send();
  const ie = (value.err as { InstructionError?: [unknown, unknown] } | null)?.InstructionError;
  const [tokenAfter, traderAfter] = value.err === null ? (value.accounts ?? [null, null]) : [null, null];
  const t0 = tokenBefore ? tokenAccountAmount(tokenBefore) : 0n;
  const t1 = value.err !== null ? null : tokenAfter ? tokenAccountAmount(Uint8Array.from(Buffer.from(tokenAfter.data[0], "base64"))) : 0n;
  const l1 = traderAfter ? big(traderAfter.lamports) : null;
  return {
    accepted: value.err === null,
    error: value.err === null ? null : (programErrorName(value.err) ?? JSON.stringify(value.err, (_, v) => (typeof v === "bigint" ? v.toString() : v))),
    failedInstruction: ie ? Number(big(ie[0])) : null,
    unitsConsumed: big(value.unitsConsumed),
    tokensChange: t1 === null ? null : t1 - t0,
    lamportsChange: l1 === null ? null : l1 - BigInt(lamportsBefore),
    logs: value.logs ?? [],
  };
}
