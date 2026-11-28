# Mister DEX integration kit

Read Mister DEX tokens and trade them **directly through the on-chain programs**, without the Mister DEX site or its API. It is meant for wallets, terminals, bots and testers.

**Status.**
- **Devnet only.** The programs are not on mainnet yet, so there are no mainnet addresses.
- **Not on npm.** The SDK is used from this repository.
- **No quotes.** The kit does not compute trade results itself. The exact result of a trade comes from the deployed programs, which run it in simulation (`simulate`).

| Part | Where |
|---|---|
| TypeScript SDK (`@solana/kit` 8.5) | `sdk/ts/src` |
| IDL of the deployed devnet programs | `sdk/idl` |
| Account bytes with known values | `sdk/fixtures/accounts.json` |
| Offline tests | `sdk/ts/test` |
| Read-only rule checks on devnet | `sdk/ts/scenarios` |
| Examples: market state; one trade in simulation | `sdk/ts/examples` |

## Programs

| | Address (devnet) |
|---|---|
| Curve (bonding curve, `Global`, fees, pause, `migrate`) | `Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd` |
| Pool (constant-product AMM; LP burned, no deposit or withdraw) | `2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9` |

Every address a trade needs follows from the token's mint. Check `Global.network` before trading: 0 is localnet, 1 is devnet, 2 is mainnet.

| Account | Program | Seeds |
|---|---|---|
| Global | curve | `"global"` |
| Curve | curve | `"curve", mint` |
| Creator fee vault | curve | `"creator-fees", mint` |
| Platform fee vault | curve | `"platform_fees"` (`7htxHz3eiaFs9Ajoh6MRJU3GZbw7sDkoNGMnxx7kasKB`) |
| Migration fund | curve | `"migration_fund"` |
| Pool | amm | `"pool", mint, [0u8; 32]` |
| LP mint | amm | `"lp-mint", pool` |
| Event authority | each | `"__event_authority"` |

Token accounts are associated token accounts: the curve's, the pool's, and the trader's. The token program is Token-2022 or classic SPL, as stored in `Curve.token_program`.

## How a token trades

1. **On the curve** (`Curve.complete == false`).
   - Constant product with virtual reserves.
   - Fee rates are **this curve's own**: `platform_fee_bps` and `creator_fee_bps`, fixed at creation. Older curves have 0.
   - A share of the platform fee (`migration_fee_bps`) goes to the migration fund.
2. **Full curve** (`complete == true`, `migrated == false`).
   - No trades until someone sends `migrate`. **Anyone may send it.**
   - After two or more buys, the migration fund pays the new pool accounts. When one buy filled the curve, the caller pays them.
3. **In the pool** (`migrated == true`).
   - Fee rates come from `Global`:
     - `pool_fee_mode` 0: fixed rates;
     - `pool_fee_mode` 1: a smooth scale by market cap, from 1.2 % down to 0.27 %.
   - The rate is computed **right before each trade** from the pool reserves and the mint's **current** supply.
   - The LP fee stays in the reserve.

**Rules the programs enforce for every caller.**
- **Fees** go to fixed addresses. Nobody can skip or redirect them.
- **Pause.** `buys_paused_until` stops buys only. `full_stop_until` stops buys and sells. Compare both with the cluster clock.
- **Minimum buy.** It is 0.001 SOL, fees included. On the curve there is one exception: a buy that takes the whole rest. In the pool there is no exception. Sells have no minimum.
- **Slippage.** Every trade carries the trader's limit: `min_tokens_out`, `max_quote_in` or `min_quote_out`.
- **Buying by amount.** The whole amount goes into the curve. A buy larger than the rest takes only the rest and charges less.
- **SOL is native lamports, not wSOL.** The trader's lamports pay, and the seller receives lamports.

**Buying through a full curve.** One transaction can hold three instructions:

1. a curve buy that takes the rest;
2. `migrate`;
3. a buy in the new pool.

## Instructions

Every instruction is Anchor. The data is an 8-byte discriminator followed by two `u64` values in little-endian.

| Program | Instruction | Discriminator | Args |
|---|---|---|---|
| curve | `buy` | `66063d1201daebea` | `quote_in`, `min_tokens_out` |
| curve | `buy_exact_tokens` | `8191d14b58a98e08` | `tokens_out`, `max_quote_in` |
| curve | `sell` | `33e685a4017f83ad` | `tokens_in`, `min_quote_out` |
| curve | `migrate` | `9beae792ec9ea21e` | — |
| amm | `buy` | `66063d1201daebea` | `quote_in`, `min_tokens_out` |
| amm | `buy_exact_out` | `18d3742869039938` | `tokens_out`, `max_quote_in` |
| amm | `sell` | `33e685a4017f83ad` | `tokens_in`, `min_quote_out` |

The account order is the IDL's; `sdk/ts/src/instructions.ts` builds it, and `sdk/ts/test/idl.test.ts` checks it. **Buy instructions also take the associated token program**, because they create the trader's token account if needed. Sells do not.

**Curve trade:**
1. trader (signer, writable)
2. Global
3. Curve (writable)
4. mint
5. curve token account (writable)
6. trader token account (writable)
7. platform fee vault (writable)
8. creator fee vault (writable)
9. migration fund (writable)
10. token program
11. associated token program — buys only
12. system program
13. event authority
14. curve program

**Pool trade** is the same, with these changes:
- the Pool account in place of the Curve;
- the pool token account in place of the curve token account;
- no migration fund;
- the amm program and its event authority at the end.

**`migrate`:** the IDL's accounts, then the migration fund as one more writable account.

## Events

Each event is emitted twice: once as a log, once as a self-CPI (`emit_cpi!`). Only events from the program's own event authority are genuine.

| Program | Event | Fields |
|---|---|---|
| curve | `TradeEventV2` | mint, trader, is_buy, quote_amount, token_amount, platform_fee, creator_fee, migration_fee, reserves before and after (virtual and real, quote and token), complete, timestamp |
| curve | `CompleteEvent` | mint, real_quote, timestamp |
| curve | `MigrateEvent` | mint, pool, quote_amount, token_amount, caller, timestamp |
| amm | `PoolCreatedEvent` | pool, mint, curve, token_program, quote_reserve, token_reserve, lp_mint, lp_burned, timestamp |
| amm | `PoolTradeEventV2` | pool, mint, trader, is_buy, quote_amount, token_amount, platform_fee, creator_fee, lp_fee, fee_ppm, fee_mode, reserves before and after, timestamp |

## Errors

Codes start at 6000. They are listed in `sdk/ts/src/errors.ts` and checked against the IDL. The ones a trader meets:

| Code | Name | Meaning |
|---|---|---|
| 6002 | `CurveComplete` | The curve is full; send `migrate` first |
| 6005 | `Slippage` | The result is worse than the trader's limit |
| 6007 | `BuysPaused` | Buys are paused |
| 6008 | `FullStop` | Buys and sells are stopped |
| 6028 | `BelowMinimumBuy` | The buy is below 0.001 SOL |
| 6034 | `MigrationFundLow` | The fund cannot pay this move yet |

## TypeScript

```ts
import { address, createSolanaRpc } from "@solana/kit";
import { buildTransaction, computeUnitLimitIx, kitFetcher, loadMarket, PROGRAMS, simulate, TRADE_COMPUTE_UNITS, tradeIx } from "./sdk/ts/src/index.ts";

const rpc = createSolanaRpc("https://api.devnet.solana.com");
const m = await loadMarket(kitFetcher(rpc), PROGRAMS.devnet, "devnet", address(MINT)); // curve, full curve or pool
const probe = await tradeIx(PROGRAMS.devnet, m, TRADER, "buy", 10_000_000n /* lamports */, 0n);
const sim = await simulate(rpc, m, TRADER, [computeUnitLimitIx(TRADE_COMPUTE_UNITS), probe]);
// sim.tokensChange: the exact tokens at this moment. Set your own limit below it, then sign:
const ix = await tradeIx(PROGRAMS.devnet, m, TRADER, "buy", 10_000_000n, (sim.tokensChange! * 99n) / 100n);
const { value: bh } = await rpc.getLatestBlockhash().send();
const unsigned = buildTransaction(TRADER, bh, [computeUnitLimitIx(TRADE_COMPUTE_UNITS), ix]); // hand to a wallet
```

Run the examples and the scenario from the repository root (see TESTING.md):

```bash
node sdk/ts/examples/state.ts https://api.devnet.solana.com devnet <mint>
```

```bash
node sdk/ts/examples/simulate.ts https://api.devnet.solana.com devnet <mint> buy 10000000 0 <trader>
```

```bash
node sdk/ts/scenarios/devnet-checks.ts https://api.devnet.solana.com devnet <mint> <trader>
```

## Verification in this repository

```bash
cd sdk/ts && npm ci && npm test
```

1. **Account decoders** match account bytes serialized by the programs (`sdk/fixtures/accounts.json`).
2. **Against the IDL:**
   - program addresses;
   - instruction and account discriminators;
   - error codes and names;
   - the accounts of every trade instruction and of `migrate`, in order, with their signer and writable flags and fixed addresses, for both token programs.

## Not in this kit

- **Quotes.** Use simulation (`simulate`).
- **Token creation.** It needs the author's signed launch intent, which this kit does not cover.
- **A Rust SDK.**
