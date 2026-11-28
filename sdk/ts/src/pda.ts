// Program-derived addresses of the Mister DEX programs. Every account a trade
// needs follows from the token's mint; the programs check each one.

import { getAddressEncoder, getProgramDerivedAddress, type Address } from "@solana/kit";
import { ATA_PROGRAM, type Programs } from "./constants.ts";

const enc = getAddressEncoder();
const te = new TextEncoder();
const b = (a: Address) => enc.encode(a) as Uint8Array;

async function pda(program: Address, seeds: (string | Uint8Array)[]): Promise<Address> {
  const [a] = await getProgramDerivedAddress({ programAddress: program, seeds: seeds.map((s) => (typeof s === "string" ? te.encode(s) : s)) });
  return a;
}

export const globalPda = (p: Programs) => pda(p.curve, ["global"]);
export const curvePda = (p: Programs, mint: Address) => pda(p.curve, ["curve", b(mint)]);
export const creatorFeeVaultPda = (p: Programs, mint: Address) => pda(p.curve, ["creator-fees", b(mint)]);
export const platformFeeVaultPda = (p: Programs) => pda(p.curve, ["platform_fees"]);
export const migrationFundPda = (p: Programs) => pda(p.curve, ["migration_fund"]);
/// Quote mint in the seed: 32 zero bytes = native SOL (v1).
export const poolPda = (p: Programs, mint: Address) => pda(p.amm, ["pool", b(mint), new Uint8Array(32)]);
export const lpMintPda = (p: Programs, pool: Address) => pda(p.amm, ["lp-mint", b(pool)]);
export const eventAuthorityPda = (program: Address) => pda(program, ["__event_authority"]);
export const ataAddress = (owner: Address, mint: Address, tokenProgram: Address) => pda(ATA_PROGRAM, [b(owner), b(tokenProgram), b(mint)]);
