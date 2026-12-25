<img src="assets/misterdex-logo-400.png" width="96" alt="Mister DEX logo">

# Mister DEX

Mister DEX is an independent token launchpad and decentralized exchange on Solana with its own bonding curve and its own AMM pools.

**Official website: [misterdex.com](https://misterdex.com)**

## Status

These are two different things:

| | Status | Since |
|---|---|---|
| **Programs on Solana mainnet** | Deployed | December 24, 2026 (UTC) |
| **Public trading on misterdex.com** | **Not open yet** | — |
| Programs on Solana devnet (test network) | Running, version 5 | November 1, 2026 (UTC) |
| Independent security audit | **None so far** | — |
| Mister DEX's own token | None | — |

A deployed program is not an opened platform. The opening will be announced on the website and here.

## The programs

| Program | What it does | Mainnet address | Explorers |
|---|---|---|---|
| `curve` | Creates tokens, sells them on a bonding curve, collects fees, holds the pause state, moves a full curve into its pool | `7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN` | [Solana Explorer](https://explorer.solana.com/address/7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN) · [Solscan](https://solscan.io/account/7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN) |
| `amm` | The pool a token trades in after its curve is full | `DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP` | [Solana Explorer](https://explorer.solana.com/address/DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP) · [Solscan](https://solscan.io/account/DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP) |

Both programs can be upgraded. An upgrade needs 2 of 3 signatures and a 72-hour delay. Deployment transactions, authorities and code hashes are in [PROGRAMS.md](PROGRAMS.md).

## Check it yourself

You need Node.js 22 or newer. The script has no dependencies, reads the chain and sends nothing:

```bash
node scripts/verify-programs.mjs
```

It compares what is published here with the network: the addresses, the deployment slots, the SHA-256 of the deployed code, who may upgrade it, the number of signatures and the delay.

## What is in this repository

| Part | What it is for |
|---|---|
| [`sdk/idl`](sdk/idl) | The interface of both programs (Anchor IDL): instructions, accounts, events, errors. For explorers, indexers and any language. |
| [`sdk/ts`](sdk/ts) | TypeScript SDK: reads a token's state, builds buy, sell and `migrate` transactions, runs a trade in simulation. For wallets, terminals and bots. |
| [`sdk/ts/examples`](sdk/ts/examples) | Two examples: a token's current state and one trade in simulation. |
| [`sdk/ts/test`](sdk/ts/test) | Offline tests: the SDK against the interface and against account bytes written by the programs. |
| [`sdk/ts/scenarios`](sdk/ts/scenarios) | Read-only checks of the trading rules, run by the deployed devnet programs in simulation. |
| [`scripts/verify-programs.mjs`](scripts/verify-programs.mjs) | The independent check above. |
| [PROGRAMS.md](PROGRAMS.md) | Addresses, deployments, authorities, limits. |
| [SECURITY.md](SECURITY.md) | How the programs are controlled, what can still go wrong, how to report a vulnerability. |
| [CHANGELOG.md](CHANGELOG.md) | Every release, with its transactions. |
| [TESTING.md](TESTING.md) | How to test on devnet. |

**Not published:** the source code of the programs, the internal trading math, the website, the indexer and the servers. The tests here check the SDK and the rules from outside. They are not an audit of the programs. Details are in [COMPONENTS.md](COMPONENTS.md).

## How a token trades

1. A token is created together with its first buy. The whole supply is issued at once: 1, 10 or 100 billion, or 1 trillion. Nobody can issue more or freeze it.
2. 75% of the supply is sold on the bonding curve. Every buy raises the price, every sell lowers it.
3. When the curve has collected 75 SOL, the token moves to its own pool with the other 25%. The pool opens at the last price of the curve. The LP tokens are burned; the liquidity stays in the pool.

Trading fees: 1.20% on the curve, from 1.200% down to 0.270% in pools. The code limits the trading fees of one trade to 2% in total.

Solana's own costs are paid separately and are not part of that limit: the network fee and the deposits for new accounts. Creating a classic SPL token also costs a Metaplex fee.

## Founder and contacts

**Nasim Aliev** — Founder of Mister DEX.

| | |
|---|---|
| Website | [misterdex.com](https://misterdex.com) |
| GitHub | [US-Nasim](https://github.com/US-Nasim) |
| X | [@iMisterDex](https://x.com/iMisterDex) |
| YouTube | [@iMisterDex](https://www.youtube.com/@iMisterDex) |
| TikTok | [@imisterdex](https://www.tiktok.com/@imisterdex) |
| Email | imisterdex@outlook.com |
| Vulnerabilities | privately, see [SECURITY.md](SECURITY.md) |

What can be checked: the releases since November 1, 2026 with their transactions ([CHANGELOG.md](CHANGELOG.md)) and the registration of the domain on October 12, 2026 ([ICANN Lookup](https://lookup.icann.org/en/lookup?q=misterdex.com)).

**Beware of look-alikes.** Other projects use the names "Mister Dex", "Mr DEX" and "MrDEX". Mister DEX is not connected with them. The only website is misterdex.com with its subdomains. Mister DEX never asks for a seed phrase or a private key.

## Licence

[Business Source License 1.1](LICENSE): source-available, not open source. You may use the kit in production to work with the Mister DEX programs. Third-party components keep their own licences ([THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)).
