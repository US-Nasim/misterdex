# Testing Mister DEX

This repository holds the **public interface of the Mister DEX on-chain programs as deployed on Solana devnet**:

- the IDL;
- a TypeScript SDK;
- read-only test scenarios and examples;
- these instructions.

The programs' source code and internal math are not public, and neither are the website, the indexer, the monitoring service or the servers (see [COMPONENTS.md](COMPONENTS.md)). **Testing is black-box:** you work against the deployed devnet programs.

How to report a vulnerability: [SECURITY.md](SECURITY.md). Never open a public issue for a vulnerability.

> **Devnet only.** No real funds are involved. Use fresh keypairs made for testing. Never use a wallet or key that holds mainnet funds.

## 1. The deployment you are testing

| What | Devnet address |
|---|---|
| Program `curve` (launch, bonding curve, fees, pause, `migrate`) | `Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd` |
| Program `amm` (the platform's own pool) | `2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9` |
| `Global` of the curve (PDA `["global"]`) | `GACP8pmVvNK196hkU58RrwJQoBpTcpXjFAfWWk7FmqD1` |
| Migration fund (PDA `["migration_fund"]`) | `EaWSvZt9Jaj2FZ4g1zZMwwY7RSFYon6pY5iRSseTzo7G` |
| Platform fee account (PDA `["platform_fees"]`) | `7htxHz3eiaFs9Ajoh6MRJU3GZbw7sDkoNGMnxx7kasKB` |
| Platform address lookup table | `BcpdsEjmd4m8GapPG23ri8TehHxvmfkKoGSrZwRU3swB` |
| Governance multisig (Squads V4). Its vault 0 holds the upgrade authority and `config_authority`. | `DounZTxF3WkR2GXqGJiZiHDhU9e1P2EHkki8yAdzPjDD`; vault `5n3Rum3sXUXgWHQ39YDvgyoRMjVKNmC4XePtEaCamf34` |
| Emergency multisig (Squads V4). Its vault 0 is `emergency_authority`. | `3fNMA9URpz2vW8kxdwnxTKPSePn4wnsNhfMZoSDfahef`; vault `AS1cAXXVJ2UezDaPcHtRTDBHmXYADpssaqKeGYgThCPV` |
| Treasury multisig (Squads V4). Its vault 0 is `fee_recipient`. | `B8rEiBPQNhc8sgrZCUgXCqcP6FfbstVFrhdU7M7Sr3gk` → `3kAJL5pJgdLf4h6dLjyfoyKye6ChRMnh7EQEEQkvacoC` |

On devnet, both multisigs are 2-of-3 **without** a time lock. This is a devnet simplification. Mainnet is planned with 2-of-3, a 72-hour time lock for upgrades and parameter changes, and three independent holders on hardware wallets.

**Fingerprint of the deployed code:**

| Program | Size, bytes | SHA-256 |
|---|---|---|
| `curve` | 715 472 | `8fbec2cf5285d749d690d9b61b0fc7b74957849f3355b9e541fa84565480d260` |
| `amm` | 332 040 | `3afad6a2d479da3b63d3fa92e598075655bbd272b7a51fd10ecb69c79d3545a4` |

The dump is padded with zeros, so compare only the first *size* bytes:

```bash
solana program dump -u devnet Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd curve.so
head -c 715472 curve.so | shasum -a 256
```

The programs are upgradeable by the governance multisig. If the devnet code changes during testing, the new fingerprint will be announced in this repository. The IDL in `sdk/idl` describes the interface of this build.

## 2. Tools

- **Node.js** 22.13 or newer, with npm. The SDK and the scenarios run as TypeScript directly; there is no build step.
- **Solana CLI (Agave)** — optional. You need it for `solana program dump` and for devnet airdrops.
- A **fresh devnet keypair** for anything you sign.

## 3. Run the checks

**Offline**, the SDK against the published interface:

```bash
cd sdk/ts && npm ci && npm test
```

It checks the account decoders against account bytes serialized by the programs (`sdk/fixtures/accounts.json`). It also checks discriminators, error codes, and the accounts, roles and fixed addresses of every trade instruction against the IDL.

**On devnet**, read-only rule checks, run by the deployed programs in simulation:

```bash
node sdk/ts/scenarios/devnet-checks.ts https://api.devnet.solana.com devnet <mint> <your-address>
```

Nothing is signed or spent. Your address needs about 0.02 devnet SOL, because the simulation checks the balance. The checks:

1. a buy below the minimum is refused;
2. a 0.01 SOL buy gives tokens;
3. demanding one token more is refused;
4. buying exactly those tokens for half the price is refused;
5. a buy and a sell of its tokens in one transaction are accepted;
6. demanding the 0.01 SOL back on the sell is refused.

On a full curve, or while buys are paused, it checks that buys are refused.

**Examples:**

```bash
node sdk/ts/examples/state.ts https://api.devnet.solana.com devnet <mint>
```

This prints where the token trades now, the pause state, the fee rates and the reserves.

```bash
node sdk/ts/examples/simulate.ts https://api.devnet.solana.com devnet <mint> buy 10000000 0 <your-address>
```

This runs one trade of your choice in simulation: `buy`, `buyExact` or `sell`, with an amount and a limit. It prints the result, or the program error by name.

**Finding tokens.** Every Mister DEX token has a `Curve` account of 406 bytes owned by the curve program. List them with `getProgramAccounts` (filter `dataSize: 406`) and decode them with `decodeCurve` from the SDK.

**Signed trades.** `tradeIx` (or `curveTradeIx` / `poolTradeIx` / `migrateIx`) builds the instruction, `buildTransaction` builds the unsigned transaction, and `sendAndConfirm` signs it with a `@solana/kit` key pair and sends it. Keep the volume low on the shared devnet.

**What to try.** Every instruction in the IDL is open to any signer; the programs must refuse what they do not allow. For example:

- pass a wrong account in place of a right one: another token's curve or token account, a foreign fee account, the other token program;
- call the governance and pause instructions with your own key;
- send trades with limits at the edge of what the simulation reports;
- trade while buys are paused or during a full stop, when one is announced.

## 4. What the programs promise

The IDL lists every instruction, account, event and error. In short:

- **Supply.** A fixed choice of 1, 10 or 100 billion, or 1 trillion, with 6 decimals. Everything is minted at creation. There is no mint or freeze authority, and metadata cannot be changed.
- **Token standard.**
  - Token-2022 is the default. The mint has exactly MetadataPointer and TokenMetadata; any other extension is refused.
  - Classic SPL with Metaplex metadata is an option.
  - The token program is stored in the curve and the pool and checked. Every transfer uses `transfer_checked`.
- **Bonding curve.**
  - Constant product with virtual reserves. 75 % of the supply is sold on the curve and 25 % goes to the pool.
  - Virtual reserves at launch are 37.5 SOL and 112.5 % of the supply. Curves created earlier on devnet keep their older parameters.
  - The curve completes at 75 SOL of real reserve. The pool then opens at exactly the last curve price.
  - The LP tokens are burned, so nobody can withdraw the liquidity.
- **Trade limits.**
  - The minimum buy is 0.001 SOL including fees. A curve buy that takes the curve's whole remainder is the exception.
  - Sells have no minimum, but the output after fees must be > 0.
  - Every trade carries the trader's slippage limit.
- **Fees.**
  - Curve: 0.75 % to the platform and 0.45 % to the creator. Each curve keeps the rates it was created with, and older curves have 0.
  - Pools: a sliding scale from 1.2 % down to 0.27 % by market cap.
  - There is a hard cap of 2 % in the code.
- **Creation.** A token is created together with its first buy. The author signs the launch parameters off-chain. No SOL is needed for that, and the signature is bound to the program, the network and the token address.
- **Pause.**
  - The single pause keys can only pause buys, for at most 72 h, once in 7 days. The pause lifts itself.
  - Sells keep working during a buy pause. A full stop exists only for an error in sells.
  - The pause is one state in the curve's `Global`, and the `amm` reads it.
- **Withdrawals.** There is no instruction that withdraws users' funds. While the code is upgradeable, this rests on the governance threshold, the time lock and audits, not on impossibility.

## 5. Rules of engagement (devnet)

- **In scope:**
  - the deployed devnet programs;
  - the IDL and the SDK in this repository;
  - anything that lets a trader, creator or outsider lose, take or lock funds;
  - bypassing a check;
  - breaking a stated rule;
  - making a trade or migration impossible for others.
- **No load or flood tests** on the shared devnet.
- **Out of scope** — do not do this:
  - attacks on any server, website, API, RPC provider or Squads infrastructure;
  - denial of service;
  - spam at a volume that disturbs other devnet users;
  - social engineering;
  - anything on mainnet.
- **Keys.** Use fresh keys. Never put a key or seed phrase into an issue, a pull request, a log or a form.
- **Reporting.**
  - Report vulnerabilities privately, as described in [SECURITY.md](SECURITY.md). Include a reproduction: a transaction, a simulation or a script.
  - Other findings (docs, the SDK, the scenarios) are welcome as issues or pull requests, per [CONTRIBUTING.md](CONTRIBUTING.md).

## 6. Known limits of the test environment

- **Devnet SOL is scarce.** The public faucet gives small amounts.
- **Creation and migration are not covered yet.**
  - Creating a token needs the author's signed launch intent, and its format is not part of this kit.
  - Filling a curve for `migrate` needs about 76 devnet SOL.
  - Test on the tokens that already exist on devnet: curves on both token standards and migrated pools.
- **Shared state.** The devnet `Global`, fee accounts and migration fund are shared by all testers.
- **The public devnet RPC limits request rates.** The scenario pauses between checks for that reason.
- **The website is not public.** Mister DEX's devnet website runs as a closed test.
- **No quotes in the SDK.** The exact result of a trade comes from simulation by the programs themselves, at the state of that moment.
