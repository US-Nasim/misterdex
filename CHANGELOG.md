# Changelog

Dates are UTC. Every release of the programs is a transaction on the network, so the dates below can be checked without trusting this file.

## 2026-12-24 — programs on Solana mainnet

Public trading is not open yet.

| Program | Deployment | Upgrade authority given to governance |
|---|---|---|
| `curve` | [`2FLaabRi…tdhRmC82`](https://explorer.solana.com/tx/2FLaabRi4c3ih3NDoaV3xpLGFiManX6DMJ8Ca54cmoqHjRJH1axFgyuc69vkEPs1Q8efEQYZmj9b8zSQtdhRmC82) | [`hH2DbaY2…FrhhtSN9`](https://explorer.solana.com/tx/hH2DbaY244oHFWfJKsWpkH3kzbBnBzbvmpJPc7x18R5mcBkSkdT3ubehjEoqV9qspKwuiXgxJW4xuRQFrhhtSN9) |
| `amm` | [`3vtSSD8M…pMdXzQTS`](https://explorer.solana.com/tx/3vtSSD8M4sAbdsVU2937Nom4BSr5RbDsqNqVzDF681Ntu46XTxtooQ4cDAQ8Q6vwjogNL5WP7vK9KZMzpMdXzQTS) | [`4ZYzorR7…RQEXwEcM`](https://explorer.solana.com/tx/4ZYzorR7xWYVeyAdFvta3vWsjsovdtCcbzWGuRuYs1YYGwmWU5QzWZGKnBsz56oC2QyF8vjYdbfi9abvRQEXwEcM) |

### SDK 0.2.0

- Mainnet addresses, and the interface of both networks (`sdk/idl` is mainnet, `sdk/idl/devnet` is devnet).
- The interfaces are named `mister_dex_curve` and `mister_dex_amm`, as they will be on chain.
- The interface matches version 5 of the programs: `set_pool_fees` and `set_pool_fee_mode` are gone, error 6039 `FirstBuyMigrateMissing` is new.
- `scripts/verify-programs.mjs` checks the published facts against the network.
- New: PROGRAMS.md, this file. Rewritten: README.md, SECURITY.md.

## Versions of the programs on devnet

Version 5 on devnet and the mainnet programs are built from the same code; only the addresses and the network differ.

| Version | Date | `curve` | `amm` | What changed |
|---|---|---|---|---|
| 5 | 2026-12-10 | [`4P5792zd…`](https://explorer.solana.com/tx/4P5792zduqfuQrJBo2h8VbkHkjay4UZUtt8f2VfWoTKVGC7bYaoUWXc4q1GAzoEPDYTHqpXiZb7t5sZAmZBUrnzr?cluster=devnet) | [`5qtaZ9x7…`](https://explorer.solana.com/tx/5qtaZ9x7ycHEjLUtSEKyqgmM1CnZtuAea1aYFcj7AbbnD3Px58csq7aFB6ZCaAsGnEaPAESiLJ7BNscbsH2fq4vL?cluster=devnet) | The sliding scale is the only pool fee; the switch to fixed rates was removed |
| 4 | 2026-11-29 | [`4Qb6Bh2y…`](https://explorer.solana.com/tx/4Qb6Bh2yhwx6XghtZGZSaXhEsQoq8pK8DfuiEHdN28W9bav1XbjiTUUfSZjexQbgGZ1xGk6efwRiqSf5L92XSfbH?cluster=devnet) | [`54GczzxE…`](https://explorer.solana.com/tx/54GczzxEHAdQdnNWc9HuPRtBP5p8W2kZVKUXu5CZJsRGWYQg5sJMWg8iUFPVPpUm6rmQ2vCx7z2QCb7rDs7kXPUw?cluster=devnet) | A curve bought whole by its first buy moves to the pool in the same transaction, paid by that buyer |
| 3 | 2026-11-12 | [`63J5aifN…`](https://explorer.solana.com/tx/63J5aifN3DSF29WWzBiZWYx6hXqsk9aqUjkSEGaqnzCf8j1YvcntJXokTjKrRFMEnGtZ86WRrp34K6SK5w5QQWz5?cluster=devnet) | [`5RzUssyg…`](https://explorer.solana.com/tx/5RzUssygD6h2cFjwpjS1wyPpZBVYynM9vQC9hQYDBDrC6rMqPPggSwTP3oET3pzSdgsJr75SUVutiZDK1eFAFmPR?cluster=devnet) | The pool rate is computed right before each trade; a separate account collects the platform's fees |
| 2 | 2026-11-09 | [`4C2q1uhX…`](https://explorer.solana.com/tx/4C2q1uhX13KJWvi7dj2qvDjQrUKpbBwD4dfessNYLAae54r5tgkMf5yg81XWtDk54mXgxayAajwnbbWX2YnpprsZ?cluster=devnet) | [`2dG7sz2d…`](https://explorer.solana.com/tx/2dG7sz2dhyYGk9x76xuoE2pKHq7piUD6HaebaJe85vvwPBqVPq9dryFSJxd69woJ9ixhK5hsFSvbZcm9xX5aNMQq?cluster=devnet) | A fund pays for moves to pools; the sliding scale of pool fees; governance is handed over in two steps |
| 1 | 2026-11-08 and 09 | [`cz6QEJxo…`](https://explorer.solana.com/tx/cz6QEJxonY8rZx3aAzV4ySVX7hJTBbceBjMtmbPertvusR3Pypr8KJN2EbDnNghysnJwiKMMSX5HKtooyBn4RPi?cluster=devnet) | [`3BcEXp78…`](https://explorer.solana.com/tx/3BcEXp78BLHEozkk55oujdndFgdJgbawpwUn4mbe4VWAr3ha8efsYhzHmXeWHCZvVwbsMDKLsDYks9GbSrgYfnSE?cluster=devnet) | 75% of the supply on the curve and 25% in the pool; a minimum buy of 0.001 SOL |
| — | 2026-11-02 | — | [`5aR6gEgu…`](https://explorer.solana.com/tx/5aR6gEguiJN4zZbvVoP3MBwBbWMzkfzkAZPDEtfWoSanXda9BC5cRPewpCifLoWtBhmxrvWh47r6DnXwEN8m3yun?cluster=devnet) | A fix found by the internal review: a move to the pool could be blocked |
| 0 | 2026-11-01 | [`49Bnunv6…`](https://explorer.solana.com/tx/49Bnunv6d18gfees5z752uvKMBD4CNxTrRLMe5Zn7Xxxmm7TKB3U35wNBw81fsyWp7PQc4rWbqyQiPfgFqvRGZCC?cluster=devnet) | [`5isiQjVQ…`](https://explorer.solana.com/tx/5isiQjVQ3rWZNbsiHMrdVvnSYZC2UNJkj5TQZGsqkWzDAcYqTfTs47fJ2EeuAdh8fasDXTCnGp8J5JuLqgXSnZwy?cluster=devnet) | First deployment |

Public RPC nodes keep devnet history for a limited time. If an old transaction no longer opens, that is why.

## This repository

- The commit history starts with SDK 0.2.0. The commits before it are not part of this repository.
- 2026-11-28 — SDK 0.1.0 was published here: the devnet interface, examples, offline tests and devnet scenarios.
