// The trade instructions of the Mister DEX programs. Anyone may send them:
// the trader is the only signer; no platform signature is needed. Account
// order is the programs' own; `test/idl.test.ts` checks it against sdk/idl.

import { AccountRole, type Address, type Instruction } from "@solana/kit";
import { ATA_PROGRAM, COMPUTE_BUDGET_PROGRAM, DISC, SYSTEM_PROGRAM, TOKEN_PROGRAM, type Programs } from "./constants.ts";
import { ataAddress, creatorFeeVaultPda, curvePda, eventAuthorityPda, globalPda, lpMintPda, migrationFundPda, platformFeeVaultPda, poolPda } from "./pda.ts";

const W = AccountRole.WRITABLE;
const R = AccountRole.READONLY;
const WS = AccountRole.WRITABLE_SIGNER;
const meta = (address: Address, role: AccountRole) => ({ address, role });

function args(disc: readonly number[], a: bigint, b: bigint): Uint8Array {
  const out = new Uint8Array(24);
  out.set(disc, 0);
  const v = new DataView(out.buffer);
  v.setBigUint64(8, a, true);
  v.setBigUint64(16, b, true);
  return out;
}

export type TradeIxArgs = {
  programs: Programs;
  trader: Address;
  mint: Address;
  /// From the curve or pool account (`tokenProgram`): Token-2022 or classic SPL.
  tokenProgram: Address;
};

/// Curve trades:
/// - `buy`: `amount` lamports in (fees included), at least `limit` tokens out;
/// - `buyExactTokens`: exactly `amount` tokens (or the rest), at most `limit` lamports;
/// - `sell`: `amount` tokens in, at least `limit` lamports out.
export type CurveTrade = "buy" | "buyExactTokens" | "sell";

export async function curveTradeIx(a: TradeIxArgs & { kind: CurveTrade; amount: bigint; limit: bigint }): Promise<Instruction> {
  const p = a.programs;
  const curve = await curvePda(p, a.mint);
  const buy = a.kind !== "sell";
  const accounts = [
    meta(a.trader, WS),
    meta(await globalPda(p), R),
    meta(curve, W),
    meta(a.mint, R),
    meta(await ataAddress(curve, a.mint, a.tokenProgram), W),
    meta(await ataAddress(a.trader, a.mint, a.tokenProgram), W),
    meta(await platformFeeVaultPda(p), W),
    meta(await creatorFeeVaultPda(p, a.mint), W),
    meta(await migrationFundPda(p), W),
    meta(a.tokenProgram, R),
    ...(buy ? [meta(ATA_PROGRAM, R)] : []),
    meta(SYSTEM_PROGRAM, R),
    meta(await eventAuthorityPda(p.curve), R),
    meta(p.curve, R),
  ];
  const disc = a.kind === "buy" ? DISC.buy : a.kind === "buyExactTokens" ? DISC.curveBuyExactTokens : DISC.sell;
  return { programAddress: p.curve, accounts, data: args(disc, a.amount, a.limit) };
}

/// Pool trades: `buy` (lamports in, min tokens), `buyExactOut` (tokens out, max lamports), `sell` (tokens in, min lamports).
export type PoolTrade = "buy" | "buyExactOut" | "sell";

export async function poolTradeIx(a: TradeIxArgs & { kind: PoolTrade; amount: bigint; limit: bigint }): Promise<Instruction> {
  const p = a.programs;
  const pool = await poolPda(p, a.mint);
  const buy = a.kind !== "sell";
  const accounts = [
    meta(a.trader, WS),
    meta(await globalPda(p), R),
    meta(pool, W),
    meta(a.mint, R),
    meta(await ataAddress(pool, a.mint, a.tokenProgram), W),
    meta(await ataAddress(a.trader, a.mint, a.tokenProgram), W),
    meta(await platformFeeVaultPda(p), W),
    meta(await creatorFeeVaultPda(p, a.mint), W),
    meta(a.tokenProgram, R),
    ...(buy ? [meta(ATA_PROGRAM, R)] : []),
    meta(SYSTEM_PROGRAM, R),
    meta(await eventAuthorityPda(p.amm), R),
    meta(p.amm, R),
  ];
  const disc = a.kind === "buy" ? DISC.buy : a.kind === "buyExactOut" ? DISC.poolBuyExactOut : DISC.sell;
  return { programAddress: p.amm, accounts, data: args(disc, a.amount, a.limit) };
}

/// `migrate` (curve program): a full curve moves into its pool. Anyone may send it.
/// The migration fund goes last (after the IDL's accounts): after two or more buys it pays the new
/// pool accounts. A curve bought whole by its first buy is moved in that same transaction, and that
/// buyer pays: the program refuses the creation otherwise (6039, FirstBuyMigrateMissing).
export async function migrateIx(p: Programs, payer: Address, mint: Address, tokenProgram: Address): Promise<Instruction> {
  const curve = await curvePda(p, mint);
  const pool = await poolPda(p, mint);
  const lpMint = await lpMintPda(p, pool);
  const accounts = [
    meta(payer, WS),
    meta(await globalPda(p), W),
    meta(curve, W),
    meta(mint, R),
    meta(await ataAddress(curve, mint, tokenProgram), W),
    meta(pool, W),
    meta(await ataAddress(pool, mint, tokenProgram), W),
    meta(lpMint, W),
    meta(await ataAddress(pool, lpMint, TOKEN_PROGRAM), W),
    meta(tokenProgram, R),
    meta(await creatorFeeVaultPda(p, mint), W),
    meta(TOKEN_PROGRAM, R),
    meta(ATA_PROGRAM, R),
    meta(SYSTEM_PROGRAM, R),
    meta(p.amm, R),
    meta(await eventAuthorityPda(p.amm), R),
    meta(await eventAuthorityPda(p.curve), R),
    meta(p.curve, R),
    meta(await migrationFundPda(p), W),
  ];
  return { programAddress: p.curve, accounts, data: new Uint8Array(DISC.migrate) };
}

export function computeUnitLimitIx(units: number): Instruction {
  const d = new Uint8Array(5);
  d[0] = 2; // SetComputeUnitLimit
  new DataView(d.buffer).setUint32(1, units, true);
  return { programAddress: COMPUTE_BUDGET_PROGRAM, data: d };
}
