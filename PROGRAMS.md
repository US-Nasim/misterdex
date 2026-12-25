# Mister DEX programs on Solana

Everything on this page can be read from the network. The quickest way is `node scripts/verify-programs.mjs` ([script](scripts/verify-programs.mjs)).

**Deployed is not opened.** The programs have been on mainnet since December 24, 2026 (UTC). Public trading on misterdex.com is not open yet.

## Mainnet

| | `curve` | `amm` |
|---|---|---|
| Purpose | Token creation, bonding curve, fees, pause, move to the pool | The pool of a token after its curve is full |
| Program ID | `7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN` | `DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP` |
| Explorers | [Solana Explorer](https://explorer.solana.com/address/7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN) · [Solscan](https://solscan.io/account/7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN) | [Solana Explorer](https://explorer.solana.com/address/DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP) · [Solscan](https://solscan.io/account/DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP) |
| Deployed (UTC) | 2026-12-24 00:09:51, slot 485193287 | 2026-12-24 00:14:48, slot 485194671 |
| Deployment transaction | [`2FLaabRi…tdhRmC82`](https://explorer.solana.com/tx/2FLaabRi4c3ih3NDoaV3xpLGFiManX6DMJ8Ca54cmoqHjRJH1axFgyuc69vkEPs1Q8efEQYZmj9b8zSQtdhRmC82) | [`3vtSSD8M…pMdXzQTS`](https://explorer.solana.com/tx/3vtSSD8M4sAbdsVU2937Nom4BSr5RbDsqNqVzDF681Ntu46XTxtooQ4cDAQ8Q6vwjogNL5WP7vK9KZMzpMdXzQTS) |
| Upgrade authority given to governance (UTC) | 2026-12-24 00:44:37, [`hH2DbaY2…FrhhtSN9`](https://explorer.solana.com/tx/hH2DbaY244oHFWfJKsWpkH3kzbBnBzbvmpJPc7x18R5mcBkSkdT3ubehjEoqV9qspKwuiXgxJW4xuRQFrhhtSN9) | 2026-12-24 00:44:57, [`4ZYzorR7…RQEXwEcM`](https://explorer.solana.com/tx/4ZYzorR7xWYVeyAdFvta3vWsjsovdtCcbzWGuRuYs1YYGwmWU5QzWZGKnBsz56oC2QyF8vjYdbfi9abvRQEXwEcM) |
| Upgrades since then | none | none |
| Size of the code, bytes | 718,392 | 329,720 |
| SHA-256 of the code | `80bf771ef2340c353f6ffed5682e22239b1901281b1c0ccd0cc3c66dc6a38d88` | `96fcfb4406ce2aa425eb610582f011fe18ce9e323f8b13aa091637b3d995a229` |

The curve program was set up in [`yVLwgS94…fR254aJx`](https://explorer.solana.com/tx/yVLwgS9476VYPT4xebNMyFsJ63goR9fXMyPF9rAJsDd9dw8Ptg26NgGEjp8KHjp2MKHQvZE68yQusEBfR254aJx) (2026-12-24 00:42:21 UTC). Its `Global` account is `Jp9tzgS1YCeSRCifjPBhbCJUbhWnq9cccFdYZCLhhbM`.

**What the hash proves.** It proves that the code has not changed since this page was written. It does not prove what the code does: the source is not published, so nobody outside can rebuild it.

## Who can change what

The rights belong to three [Squads](https://squads.xyz) multisigs. Each needs 2 of 3 signatures.

| Group | Multisig | Its vault (signs in the programs) | Delay |
|---|---|---|---|
| Governance | `8Bi8SM8pb7nXY5sp3rWK4mZrfqN3jNddhEjAzS9jQ94n` | `AZKDtbh4i8QEqkjv63mUvwWJXCVuxmAa9zXQGn6aHZ5R` | 72 hours |
| Emergency | `2yJecmm96Zqz5B3WGWZNrYn9PLuycGKZ94TgPzyUZHr9` | `2zdduzvVq21HhYNV6moukDy4kKco5uf3FxXyn2YaXBNJ` | none |
| Treasury | `8dAPpgifaSLyedUmK6ExuNuexVxNZcxFn1dqeGXgBhPv` | `Eefxtrgc67wjPJCnXVjshj3saxXuTyuWwLwYbCi5G73R` | none |

| Right | Who | Limit |
|---|---|---|
| Upgrade the programs | Governance | 72 hours |
| Set the fees of new curves | Governance | 72 hours. The trading fees together are at most 2% in the code; Solana network costs are separate. Existing curves keep their rates |
| Appoint pause keys, change the emergency and treasury groups | Governance | 72 hours |
| Withdraw from the fund that pays for moves to pools | Governance | 72 hours; this is the platform's money, not users' |
| Pause token creation and buys, extend the pause, end it early | Emergency | up to 72 hours at a time, but the number of extensions is not limited; sells keep working |
| Pause token creation and buys | One pause key | up to 72 hours, then it ends by itself; once in 7 days for all pause keys together; this key cannot extend it; sells keep working |
| Stop everything, sells included | Emergency; by our rules only for an error in sells, the programs do not check the reason | up to 72 hours, once in 30 days, cannot be extended |
| Receive the platform's fees | Treasury | no access to the funds of curves and pools |

**All three groups have the same three members.** Two stolen keys would give all of these rights. An upgrade can change any rule on this page. The 72-hour delay makes it visible in advance, and that is its purpose.

## How an upgrade works

1. The new code is uploaded to a buffer on the network. Anyone can see it and its hash.
2. Governance creates a proposal, and two of the three members approve it.
3. The 72-hour delay starts. During it the proposal stays visible in the governance multisig.
4. After the delay the upgrade can be executed. The deployment slot and the hash change, and `verify-programs.mjs` reports a mismatch until this page is updated.

Planned upgrades will be announced on the website and in [CHANGELOG.md](CHANGELOG.md) before step 4.

## How the programs, the domain and this repository are linked

| Link | Where to see it | Now |
|---|---|---|
| This repository → domain | the `Website` field and [README.md](README.md) | yes |
| Domain → this repository | links on [misterdex.com](https://misterdex.com) | yes |
| Domain → programs | the front page of [misterdex.com](https://misterdex.com) shows both addresses; after the opening, the page for developers will also show who controls them | yes |
| Programs → domain | name, website and security contact written on chain with [Program Metadata](https://github.com/solana-program/program-metadata); only the upgrade authority can write it | planned |

A program that only claims to be Mister DEX will fail at least one of these checks.

## Devnet

The test network runs the same version of the programs with its own addresses. Devnet SOL and tokens have no value.

| | `curve` | `amm` |
|---|---|---|
| Program ID | [`Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd`](https://explorer.solana.com/address/Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd?cluster=devnet) | [`2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9`](https://explorer.solana.com/address/2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9?cluster=devnet) |
| Last upgrade (UTC) | 2026-12-10 00:57:57, slot 531370306 | 2026-12-10 00:48:40, slot 531367997 |
| Size of the code, bytes | 718,688 | 329,720 |
| SHA-256 of the code | `365087aabbe3d35444fe68e90fe3d7bacb6f29bcde1fb83389488aff0242d159` | `d31d92fd27f8a98dba1b00279e4923d919e2fb17a952eb0818fd5bd782185e02` |

On devnet the governance multisig is 2 of 3 **without** a delay.
