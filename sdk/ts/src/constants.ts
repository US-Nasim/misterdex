// Addresses and fixed rules of the Mister DEX programs.

import { address, type Address } from "@solana/kit";

export type Programs = { curve: Address; amm: Address };

/// The program addresses: the same on localnet and devnet, their own on mainnet.
/// The mainnet programs were deployed on 2026-12-24 (UTC). That is not the
/// opening of the platform: see the status in the repository's README.
export const PROGRAMS: Record<"localnet" | "devnet" | "mainnet", Programs> = {
  localnet: { curve: address("Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd"), amm: address("2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9") },
  devnet: { curve: address("Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd"), amm: address("2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9") },
  mainnet: { curve: address("7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN"), amm: address("DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP") },
};

/// `Global.network`: the network the programs were initialized for. A client
/// must refuse a Global whose network is not the one it thinks it talks to.
export const NETWORK_CODE = { localnet: 0, devnet: 1, mainnet: 2 } as const;
export type Network = keyof typeof NETWORK_CODE;

export const SYSTEM_PROGRAM = address("11111111111111111111111111111111");
export const TOKEN_PROGRAM = address("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
export const TOKEN_2022_PROGRAM = address("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");
export const ATA_PROGRAM = address("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL");
export const COMPUTE_BUDGET_PROGRAM = address("ComputeBudget111111111111111111111111111111");

/// Account layout version every account must carry (`STATE_VERSION`).
export const STATE_VERSION = 1;
/// 6 decimals for every token.
export const DECIMALS = 6;
/// Smallest buy, fees included: curve and pool; a curve buy that takes
/// the whole rest may be smaller. Sells have no minimum.
export const MIN_BUY_LAMPORTS = 1_000_000n;
/// The most one move to the pool takes from the migration fund.
export const MAX_MIGRATION_COST = 20_000_000n;
/// The platform fee account always keeps this much.
export const PLATFORM_FEE_RESERVE = 10_000_000n;

/// Compute limits measured on the programs:
/// one trade; `migrate` alone; `migrate` plus a pool trade (a through-buy).
export const TRADE_COMPUTE_UNITS = 250_000;
export const MIGRATE_COMPUTE_UNITS = 300_000;
export const THROUGH_COMPUTE_UNITS = 450_000;

/// Anchor discriminators (sdk/idl/curve.json, sdk/idl/amm.json).
export const DISC = {
  curveAccount: [191, 180, 249, 66, 180, 71, 51, 182],
  globalAccount: [167, 232, 232, 177, 200, 108, 114, 127],
  poolAccount: [241, 154, 109, 4, 17, 177, 109, 188],
  /// Same name and bytes in both programs.
  buy: [102, 6, 61, 18, 1, 218, 235, 234],
  sell: [51, 230, 133, 164, 1, 127, 131, 173],
  curveBuyExactTokens: [129, 145, 209, 75, 88, 169, 142, 8],
  poolBuyExactOut: [24, 211, 116, 40, 105, 3, 153, 56],
  migrate: [155, 234, 231, 146, 236, 158, 162, 30],
} as const;
