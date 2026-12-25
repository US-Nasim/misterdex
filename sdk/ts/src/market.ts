// A token's market from on-chain accounts only: where the token trades (curve,
// full curve waiting for `migrate`, pool), the pause state and the fee rates
// stored in the accounts. Quotes are not part of this kit: to learn the exact
// result of a trade, let the programs run it in simulation
// (`examples/simulate.ts`).

import { type Address, type GetMultipleAccountsApi, type Instruction, type Rpc } from "@solana/kit";
import { decodeCurve, decodeGlobal, decodePool, mintSupply, type CurveAccount, type GlobalAccount, type PoolAccount } from "./accounts.ts";
import { MAX_MIGRATION_COST, MIGRATE_COMPUTE_UNITS, NETWORK_CODE, TOKEN_2022_PROGRAM, TOKEN_PROGRAM, type Network, type Programs } from "./constants.ts";
import { computeUnitLimitIx, migrateIx } from "./instructions.ts";
import { curvePda, globalPda, migrationFundPda, poolPda } from "./pda.ts";

export class MarketError extends Error {
  code: string;
  constructor(code: string, detail?: string) {
    super(detail ? `${code}: ${detail}` : code);
    this.code = code;
  }
}

/// Reads raw account data (null for a missing account). Any RPC client fits;
/// `kitFetcher` adapts a `@solana/kit` RPC.
export type FetchAccounts = (addresses: Address[]) => Promise<(Uint8Array | null)[]>;

type KitRpc = Rpc<GetMultipleAccountsApi>;

export function kitFetcher(rpc: KitRpc): FetchAccounts {
  return async (addresses) => {
    const { value } = await rpc.getMultipleAccounts(addresses, { encoding: "base64" }).send();
    return value.map((v) => (v ? Uint8Array.from(atob(v.data[0]), (c) => c.charCodeAt(0)) : null));
  };
}

export type Market = {
  kind: "curve" | "awaiting-migration" | "pool";
  mint: Address;
  tokenProgram: Address;
  global: GlobalAccount;
  curve: CurveAccount;
  pool: PoolAccount | null;
  /// The mint's current supply (the pool's fee rate follows the market cap at it).
  supply: bigint;
  /// The migration fund can pay one more move (unknown = null; the program decides).
  fundCanPay: boolean | null;
};

/// Loads a token's market. `network` is checked against `Global.network`.
/// `fundLamports` / `rentExemptZero`: optional, to know whether the migration
/// fund can pay a move now (lamports of the fund account and the rent-exempt
/// minimum of a 0-byte account); without them `fundCanPay` is null.
export async function loadMarket(fetch: FetchAccounts, programs: Programs, network: Network, mint: Address, fund?: { fundLamports: bigint; rentExemptZero: bigint }): Promise<Market> {
  const [g, c, p, m] = await fetch([await globalPda(programs), await curvePda(programs, mint), await poolPda(programs, mint), mint]);
  if (!g) throw new MarketError("NoGlobal");
  const global = decodeGlobal(g);
  if (global.network !== NETWORK_CODE[network]) throw new MarketError("WrongNetwork", `Global.network = ${global.network}`);
  if (!c) throw new MarketError("NotFound", "no curve for this mint: not a Mister DEX token");
  const curve = decodeCurve(c);
  if (curve.mint !== mint) throw new MarketError("NotFound");
  if (curve.tokenProgram !== TOKEN_2022_PROGRAM && curve.tokenProgram !== TOKEN_PROGRAM) throw new MarketError("InvalidTokenProgram");
  if (!m) throw new MarketError("NotFound", "mint account missing");
  // The program trades a curve only while virtual − real quote equals its starting virtual quote.
  if (!curve.migrated && curve.virtualQuote - curve.realQuote !== curve.initialVirtualQuote) throw new MarketError("InvalidState", "curve reserves");
  let pool: PoolAccount | null = null;
  let kind: Market["kind"] = "curve";
  if (curve.migrated) {
    if (!p) throw new MarketError("NotFound", "migrated but no pool");
    pool = decodePool(p);
    if (pool.mint !== mint || pool.tokenProgram !== curve.tokenProgram) throw new MarketError("InvalidAccount");
    kind = "pool";
  } else if (curve.complete) {
    kind = "awaiting-migration";
  }
  const fundCanPay = fund ? fund.fundLamports >= fund.rentExemptZero + MAX_MIGRATION_COST : null;
  return { kind, mint, tokenProgram: curve.tokenProgram, global, curve, pool, supply: mintSupply(m), fundCanPay };
}

/// The address whose lamports tell whether the fund can pay (see loadMarket).
export const migrationFundAddress = migrationFundPda;

/// `migrate` alone, for a full curve (anyone may send it).
export async function planMigrate(programs: Programs, m: Market, payer: Address): Promise<Instruction[]> {
  if (m.kind !== "awaiting-migration") throw new MarketError(m.kind === "pool" ? "AlreadyMigrated" : "CurveNotComplete");
  return [computeUnitLimitIx(MIGRATE_COMPUTE_UNITS), await migrateIx(programs, payer, m.mint, m.tokenProgram)];
}
