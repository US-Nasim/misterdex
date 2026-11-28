# What is in this repository

| Path | What it is |
|---|---|
| `sdk/idl` | Anchor IDL of the two deployed devnet programs, `curve` and `amm`: instructions, accounts, types, events, errors, constants. |
| `sdk/ts` | TypeScript SDK (`@solana/kit`). It provides account decoders, addresses, trade and `migrate` instructions, program errors, transaction building and sending, and simulation of trades by the deployed programs. |
| `sdk/ts/test` | Offline tests: the SDK against the IDL and against account bytes serialized by the programs. |
| `sdk/ts/scenarios` | `devnet-checks.ts`: read-only checks of the trading rules, run by the deployed programs in simulation. |
| `sdk/ts/examples` | `state.ts` (a token's market state) and `simulate.ts` (one trade of your choice, in simulation). |
| `sdk/fixtures` | `accounts.json`: `Curve`, `Global` and `Pool` account bytes with known values, for the decoder tests. |
| `sdk/README.md` | The integration guide: accounts, instructions, account order, events, errors. |
| `TESTING.md` | How to test the deployment, what the programs promise, the rules of engagement. |
| `LICENSE` | Business Source License 1.1 for this repository's own content. |
| `THIRD-PARTY-NOTICES.md`, `THIRD_PARTY_LICENSES/` | Third-party licences and notices. |

## Not public

These parts of Mister DEX exist but are not in this repository:

- the source code of the on-chain programs `curve` and `amm`;
- the internal trading math, including quotes;
- the indexer, which reads the chain into the platform's database;
- the monitoring service;
- the website and its API;
- the servers, the deployment and the operational runbooks.

The programs themselves are deployed on devnet and can be tested as a black box (see TESTING.md).
