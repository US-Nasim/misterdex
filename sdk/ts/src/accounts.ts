// Account layouts of the Mister DEX programs, read from raw account bytes
// (Anchor: 8-byte discriminator, then the fields in declaration order).
// Offsets are checked against account bytes serialized by the programs' own
// account types (sdk/fixtures/accounts.json).

import { getAddressDecoder, type Address } from "@solana/kit";
import { DISC, STATE_VERSION } from "./constants.ts";

const dec = getAddressDecoder();
const view = (b: Uint8Array) => new DataView(b.buffer, b.byteOffset, b.byteLength);
const u64 = (b: Uint8Array, o: number) => view(b).getBigUint64(o, true);
const i64 = (b: Uint8Array, o: number) => view(b).getBigInt64(o, true);
const u32 = (b: Uint8Array, o: number) => view(b).getUint32(o, true);
const u16 = (b: Uint8Array, o: number) => view(b).getUint16(o, true);
const key = (b: Uint8Array, o: number) => dec.decode(b.subarray(o, o + 32));

export class AccountError extends Error {}

function expect(b: Uint8Array, disc: readonly number[], size: number, what: string) {
  if (b.length < size || disc.some((x, i) => b[i] !== x)) throw new AccountError(`not a ${what} account`);
  if (b[8] !== STATE_VERSION) throw new AccountError(`${what}: unsupported version ${b[8]}`);
}

export const CURVE_SIZE = 406;
export const GLOBAL_SIZE = 568;
export const POOL_SIZE = 330;

/// The curve program's `Curve` account, PDA `["curve", mint]`.
export type CurveAccount = {
  /// 0 Token-2022, 1 classic SPL.
  tokenStandard: number;
  /// 0..3: 1 B, 10 B, 100 B, 1 T whole tokens.
  supplyOption: number;
  mint: Address;
  tokenProgram: Address;
  /// The default address (all zeros) = native SOL, the only quote in v1.
  quoteMint: Address;
  author: Address;
  firstBuyer: Address;
  /// Receives the creator's fee share.
  feeBeneficiary: Address;
  launchNonce: bigint;
  virtualQuote: bigint;
  virtualToken: bigint;
  realQuote: bigint;
  realToken: bigint;
  totalSupply: bigint;
  initialVirtualQuote: bigint;
  /// Full: no trading until `migrate`.
  complete: boolean;
  /// Moved to its pool: trade in the pool.
  migrated: boolean;
  /// Fee rates of this curve, fixed at creation (older curves: 0).
  platformFeeBps: number;
  creatorFeeBps: number;
  termsVersion: number;
  createdAt: bigint;
  /// 1 when the curve counts its buys; 0 for older curves.
  buysCounted: number;
  migrationPaidByFund: boolean;
  buyCount: number;
  /// Share of each trade (out of the platform fee) for the migration fund.
  migrationFeeBps: number;
  migrationFeesTotal: bigint;
  migrationCostPaid: bigint;
};

export function decodeCurve(b: Uint8Array): CurveAccount {
  expect(b, DISC.curveAccount, CURVE_SIZE, "Curve");
  return {
    tokenStandard: b[10],
    supplyOption: b[11],
    mint: key(b, 12),
    tokenProgram: key(b, 44),
    quoteMint: key(b, 76),
    author: key(b, 108),
    firstBuyer: key(b, 140),
    feeBeneficiary: key(b, 172),
    launchNonce: u64(b, 204),
    virtualQuote: u64(b, 212),
    virtualToken: u64(b, 220),
    realQuote: u64(b, 228),
    realToken: u64(b, 236),
    totalSupply: u64(b, 244),
    initialVirtualQuote: u64(b, 252),
    complete: b[260] === 1,
    migrated: b[261] === 1,
    platformFeeBps: u16(b, 262),
    creatorFeeBps: u16(b, 264),
    termsVersion: u32(b, 266),
    createdAt: i64(b, 270),
    buysCounted: b[278],
    migrationPaidByFund: b[279] === 1,
    buyCount: u32(b, 280),
    migrationFeeBps: u16(b, 284),
    migrationFeesTotal: u64(b, 286),
    migrationCostPaid: u64(b, 294),
  };
}

/// The curve program's `Global` account, PDA `["global"]`: pause state
/// and the curve rates of new tokens, also read by the pool program.
export type GlobalAccount = {
  network: number;
  feeRecipient: Address;
  /// Rates new curves get (each curve keeps its own copy).
  platformFeeBps: number;
  creatorFeeBps: number;
  /// Former fixed pool rates: unused since version 5, 0 in the layout.
  poolPlatformFeeBps: number;
  poolCreatorFeeBps: number;
  termsVersion: number;
  buysPausedUntil: bigint;
  fullStopUntil: bigint;
  /// Former switch, always 1: pools take the scale by market cap and ignore this byte.
  poolFeeMode: number;
};

export function decodeGlobal(b: Uint8Array): GlobalAccount {
  expect(b, DISC.globalAccount, GLOBAL_SIZE, "Global");
  return {
    network: b[11],
    feeRecipient: key(b, 76),
    platformFeeBps: u16(b, 268),
    creatorFeeBps: u16(b, 270),
    poolPlatformFeeBps: u16(b, 272),
    poolCreatorFeeBps: u16(b, 274),
    termsVersion: u32(b, 276),
    buysPausedUntil: i64(b, 280),
    fullStopUntil: i64(b, 288),
    poolFeeMode: b[344],
  };
}

/// The pool program's `Pool` account, PDA `["pool", mint, 32 zero bytes]`.
export type PoolAccount = {
  mint: Address;
  tokenProgram: Address;
  quoteMint: Address;
  curve: Address;
  quoteReserve: bigint;
  tokenReserve: bigint;
  lpMint: Address;
  lpBurned: bigint;
  createdAt: bigint;
  /// Information only: the rate (ppm) and slot of the last trade.
  feeSlot: bigint;
  feePpm: number;
};

export function decodePool(b: Uint8Array): PoolAccount {
  expect(b, DISC.poolAccount, POOL_SIZE, "Pool");
  return {
    mint: key(b, 10),
    tokenProgram: key(b, 42),
    quoteMint: key(b, 74),
    curve: key(b, 106),
    quoteReserve: u64(b, 138),
    tokenReserve: u64(b, 146),
    lpMint: key(b, 154),
    lpBurned: u64(b, 186),
    createdAt: i64(b, 194),
    feeSlot: u64(b, 202),
    feePpm: u32(b, 210),
  };
}

/// Current supply of a mint (same base layout in both token programs). The
/// pool's fee rate follows the market cap at THIS supply.
export function mintSupply(b: Uint8Array): bigint {
  if (b.length < 82) throw new AccountError("not a mint");
  return u64(b, 36);
}

/// Balance of a token account (same base layout in both token programs).
export function tokenAccountAmount(b: Uint8Array): bigint {
  if (b.length < 72) throw new AccountError("not a token account");
  return u64(b, 64);
}

/// What the pause state allows at `nowSec` (unix seconds, the cluster clock):
/// buys need no buy pause and no full stop; sells need no full stop.
export function pauseState(g: Pick<GlobalAccount, "buysPausedUntil" | "fullStopUntil">, nowSec: bigint) {
  const fullStop = nowSec < g.fullStopUntil;
  return { buysOpen: !fullStop && nowSec >= g.buysPausedUntil, sellsOpen: !fullStop, fullStop };
}

/// Does the migration fund pay the pool accounts of this curve's move?
/// `extraBuys`: buys the same transaction makes before `migrate`.
export function migrationPaidByPlatform(c: Pick<CurveAccount, "buysCounted" | "buyCount">, extraBuys = 0): boolean {
  return c.buysCounted === 0 || c.buyCount + extraBuys >= 2;
}
