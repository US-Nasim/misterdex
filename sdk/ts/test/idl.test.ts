// The SDK against the published interface of both networks (sdk/idl is
// mainnet, sdk/idl/devnet is devnet): program addresses,
// discriminators, error codes, and the accounts of every trade instruction in
// order, with the IDL's signer and writable flags and fixed addresses.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { AccountRole, getAddressDecoder, type Instruction } from "@solana/kit";
import { curveTradeIx, DISC, migrateIx, migrationFundPda, poolTradeIx, PROGRAM_ERRORS, PROGRAMS, TOKEN_2022_PROGRAM, TOKEN_PROGRAM } from "../src/index.ts";

type IdlAccount = { name: string; writable?: boolean; signer?: boolean; address?: string };
type IdlIx = { name: string; discriminator: number[]; accounts: IdlAccount[] };
type Idl = { address: string; instructions: IdlIx[]; accounts: { name: string; discriminator: number[] }[]; errors?: { code: number; name: string }[] };

const load = (name: string): Idl => JSON.parse(readFileSync(new URL(`../../idl/${name}.json`, import.meta.url), "utf8"));
const NETS = [
  { net: "mainnet", p: PROGRAMS.mainnet, curve: load("curve"), amm: load("amm") },
  { net: "devnet", p: PROGRAMS.devnet, curve: load("devnet/curve"), amm: load("devnet/amm") },
] as const;
const ix = (idl: Idl, name: string): IdlIx => {
  const found = idl.instructions.find((i) => i.name === name);
  assert.ok(found, `instruction ${name}`);
  return found;
};
const accountDisc = (idl: Idl, name: string) => idl.accounts.find((a) => a.name === name)?.discriminator;
const k = (n: number) => getAddressDecoder().decode(new Uint8Array(32).fill(n));

function matchesIdl(got: Instruction, want: IdlIx, remaining = 0) {
  const metas = got.accounts ?? [];
  assert.equal(metas.length, want.accounts.length + remaining, `${want.name}: number of accounts`);
  want.accounts.forEach((a, i) => {
    const role = a.signer ? (a.writable ? AccountRole.WRITABLE_SIGNER : AccountRole.READONLY_SIGNER) : a.writable ? AccountRole.WRITABLE : AccountRole.READONLY;
    assert.equal(metas[i].role, role, `${want.name}.${a.name}: role`);
    if (a.address) assert.equal(metas[i].address, a.address, `${want.name}.${a.name}: address`);
  });
  assert.deepEqual([...(got.data ?? []).slice(0, 8)], want.discriminator, `${want.name}: discriminator`);
}

for (const { net, p, curve, amm } of NETS) {
  test(`${net}: program addresses match the IDL`, () => {
    assert.equal(curve.address, p.curve);
    assert.equal(amm.address, p.amm);
  });

  test(`${net}: discriminators match the IDL`, () => {
    assert.deepEqual([...DISC.buy], ix(curve, "buy").discriminator);
    assert.deepEqual([...DISC.buy], ix(amm, "buy").discriminator);
    assert.deepEqual([...DISC.sell], ix(curve, "sell").discriminator);
    assert.deepEqual([...DISC.sell], ix(amm, "sell").discriminator);
    assert.deepEqual([...DISC.curveBuyExactTokens], ix(curve, "buy_exact_tokens").discriminator);
    assert.deepEqual([...DISC.poolBuyExactOut], ix(amm, "buy_exact_out").discriminator);
    assert.deepEqual([...DISC.migrate], ix(curve, "migrate").discriminator);
    assert.deepEqual([...DISC.curveAccount], accountDisc(curve, "Curve"));
    assert.deepEqual([...DISC.globalAccount], accountDisc(curve, "Global"));
    assert.deepEqual([...DISC.poolAccount], accountDisc(amm, "Pool"));
  });

  test(`${net}: error codes match the IDL`, () => {
    const errors = curve.errors ?? [];
    assert.ok(errors.length >= 40, `${errors.length} errors`);
    for (const e of errors) assert.equal(PROGRAM_ERRORS[e.code], e.name, `code ${e.code}`);
    assert.equal(Object.keys(PROGRAM_ERRORS).length, errors.length);
  });

  test(`${net}: trade and migrate instructions pass the IDL's accounts in order`, async () => {
    for (const tokenProgram of [TOKEN_2022_PROGRAM, TOKEN_PROGRAM]) {
      const base = { programs: p, trader: k(1), mint: k(2), tokenProgram, amount: 1n, limit: 0n };
      for (const [kind, name] of [["buy", "buy"], ["buyExactTokens", "buy_exact_tokens"], ["sell", "sell"]] as const) {
        matchesIdl(await curveTradeIx({ ...base, kind }), ix(curve, name));
      }
      for (const [kind, name] of [["buy", "buy"], ["buyExactOut", "buy_exact_out"], ["sell", "sell"]] as const) {
        matchesIdl(await poolTradeIx({ ...base, kind }), ix(amm, name));
      }
      // migrate: the IDL's accounts, then the migration fund as the one remaining account.
      const m = await migrateIx(p, k(1), k(2), tokenProgram);
      matchesIdl(m, ix(curve, "migrate"), 1);
      assert.equal(m.accounts?.at(-1)?.address, await migrationFundPda(p));
      assert.equal(m.accounts?.at(-1)?.role, AccountRole.WRITABLE);
    }
  });
}

test("the two networks have the same interface, apart from addresses", () => {
  const shape = (idl: Idl) => idl.instructions.map((i) => [i.name, i.discriminator, i.accounts.map((a) => [a.name, !!a.writable, !!a.signer])]);
  assert.deepEqual(shape(NETS[0].curve), shape(NETS[1].curve));
  assert.deepEqual(shape(NETS[0].amm), shape(NETS[1].amm));
  assert.deepEqual(NETS[0].curve.errors, NETS[1].curve.errors);
});
