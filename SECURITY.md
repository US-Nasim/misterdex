# Security

## Audit status

**No independent security audit of Mister DEX has been done.** Audits are planned step by step once the platform has revenue. No date is set.

Everything done so far was done inside the project: automated tests of the calculations, tests on a local Solana network, work on devnet since November 1, 2026, a full rehearsal of the deployment, and an internal review of the programs, the website and the server. This does not replace an independent audit. Take it into account when you decide how much to risk.

The source code of the programs is not published, so outsiders cannot review it either.

## How the programs protect users

| Mechanism | What it does | Where to check it |
|---|---|---|
| No withdrawal instruction | The current code has no instruction that takes users' funds or pool liquidity | the instruction list in [`sdk/idl`](sdk/idl) |
| Fixed supply | Nobody can issue more tokens or freeze them, and the token's data cannot be changed | the mint account of any token: no mint or freeze authority |
| LP tokens are burned | The LP tokens of a pool are burned when it opens, so nobody holds a share to redeem. The liquidity itself stays in the pool | `lp_burned` in the `Pool` account, the supply of the LP mint |
| Limit on trading fees | The trading fees of one trade, all parts together, cannot be set above 2%. Solana's own costs are separate: the network fee and the deposits for new accounts | changing the limit needs an upgrade |
| The trader's own limit | Every trade carries the worst result the trader accepts; a worse one is refused | error `Slippage` |
| Pause with an end time | A pause of buys ends by itself, at most 72 hours after it was set. The emergency multisig can extend it, up to 72 hours each time, and the number of extensions is not limited. Sells keep working | `buys_paused_until`, `full_stop_until` in `Global` |
| Delay | Upgrades and new parameters need 2 of 3 signatures and 72 hours | the governance multisig in [PROGRAMS.md](PROGRAMS.md) |

## What can still go wrong

- The code may contain an error nobody has found.
- The programs can be upgraded, and an upgrade can change any rule. The delay gives time to notice it, not a guarantee.
- All three multisigs have the same three members. Two stolen keys would give all the rights.
- Buys can stay paused for longer than 72 hours, because the emergency multisig can extend the pause again and again.
- In an emergency, sells can be stopped too, for up to 72 hours, at most once in 30 days. This stop cannot be extended.
- Tokens are created by users. Mister DEX does not check or recommend them. Any token can lose all its value.
- The platform is new and has almost no track record.

## Reporting a vulnerability

Report it **privately**:

1. [Report a vulnerability](https://github.com/US-Nasim/misterdex/security/advisories/new) in the Security section of this repository, or
2. write to imisterdex@outlook.com with "Security" in the subject.

Please include what is affected, the steps to reproduce it, the possible impact, and a transaction, simulation or script. Never send a private key or a seed phrase.

- Do not open a public issue and do not publish the details until it is fixed.
- After reviewing a report, we tell you what we are going to do about it. We do not promise a fixed response time.
- There is no paid bug bounty. With your permission we name you in the credits.

**In scope:** the programs in [PROGRAMS.md](PROGRAMS.md), the SDK and the interface in this repository, misterdex.com and its subdomains.

**Rules:**

- Test on devnet ([TESTING.md](TESTING.md)). On mainnet, only read and simulate.
- Never touch other people's funds, accounts or data.
- No denial of service, no load tests, no spam, no social engineering.
- Third-party services (RPC providers, Squads, wallets, GitHub) are out of scope.
