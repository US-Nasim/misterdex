// Account offsets against account bytes serialized by the programs' own
// account types (sdk/fixtures/accounts.json).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { getAddressDecoder } from "@solana/kit";
import { decodeCurve, decodeGlobal, decodePool } from "../src/index.ts";

const fx = JSON.parse(readFileSync(new URL("../../fixtures/accounts.json", import.meta.url), "utf8"));
const bytes = (s: string) => Uint8Array.from(Buffer.from(s, "base64"));
const k = (n: number) => getAddressDecoder().decode(new Uint8Array(32).fill(n));

test("Curve, Global and Pool decode to the values the program structs hold", () => {
  assert.deepEqual(decodeCurve(bytes(fx.curve)), {
    tokenStandard: 1, supplyOption: 2, mint: k(1), tokenProgram: k(2), quoteMint: k(3), author: k(4), firstBuyer: k(5), feeBeneficiary: k(6),
    launchNonce: 0x0102_0304_0506_0708n, virtualQuote: 41_000_000_001n, virtualToken: 1_000_000_000_000_002n, realQuote: 3_500_000_001n, realToken: 700_000_000_000_003n,
    totalSupply: 100_000_000_000_000_000n, initialVirtualQuote: 37_500_000_000n, complete: false, migrated: true, platformFeeBps: 75, creatorFeeBps: 45,
    termsVersion: 7, createdAt: 1_762_000_000n, buysCounted: 1, migrationPaidByFund: true, buyCount: 123_456, migrationFeeBps: 2, migrationFeesTotal: 9_999n, migrationCostPaid: 8_888n,
  });
  assert.deepEqual(decodeGlobal(bytes(fx.global)), {
    network: 1, feeRecipient: k(13), platformFeeBps: 75, creatorFeeBps: 45, poolPlatformFeeBps: 33, poolCreatorFeeBps: 22, termsVersion: 9,
    buysPausedUntil: 1_800_000_001n, fullStopUntil: 1_800_000_002n, poolFeeMode: 1,
  });
  assert.deepEqual(decodePool(bytes(fx.pool)), {
    mint: k(21), tokenProgram: k(22), quoteMint: k(23), curve: k(24), quoteReserve: 75_000_000_123n, tokenReserve: 250_000_000_000_456n, lpMint: k(25), lpBurned: 777n,
    createdAt: 1_763_000_000n, feeSlot: 424_242n, feePpm: 11_300,
  });
  assert.throws(() => decodePool(bytes(fx.curve)), /not a Pool/);
  const bad = bytes(fx.curve);
  bad[8] = 2;
  assert.throws(() => decodeCurve(bad), /unsupported version/);
});
