# @misterdex/sdk

TypeScript SDK for the [Mister DEX](https://misterdex.com) programs on Solana: the bonding curve and the AMM pools.

- Reads where a token trades now, its reserves, fee rates and the pause state.
- Builds `buy`, `sell` and `migrate` instructions and unsigned transactions.
- Runs a trade in simulation by the deployed programs, which gives the exact result at that moment.

It does not calculate quotes and does not create tokens.

**Status.** The programs are deployed on Solana mainnet. Public trading on misterdex.com is not open yet. No independent security audit has been done.

```ts
import { address, createSolanaRpc } from "@solana/kit";
import { kitFetcher, loadMarket, PROGRAMS } from "@misterdex/sdk";

const rpc = createSolanaRpc("https://api.devnet.solana.com");
const market = await loadMarket(kitFetcher(rpc), PROGRAMS.devnet, "devnet", address(MINT));
console.log(market.kind, market.curve.realQuote); // "curve" | "awaiting-migration" | "pool"
```

The integration guide, the program interface (IDL), the examples and the tests are in the [repository](https://github.com/US-Nasim/misterdex). Addresses and hashes to check the programs: [PROGRAMS.md](https://github.com/US-Nasim/misterdex/blob/main/PROGRAMS.md).

Licence: Business Source License 1.1. Production use with the Mister DEX programs is allowed.
