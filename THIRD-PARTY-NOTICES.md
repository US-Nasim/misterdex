# Third-party notices

This repository's own content is licensed under the Business Source License 1.1 ([LICENSE](LICENSE)). Third-party software keeps its own licence. The licences of every third-party package named here, as each package declares them, are listed in [THIRD_PARTY_LICENSES/dependencies.md](THIRD_PARTY_LICENSES/dependencies.md).

## 1. The SDK's npm packages

The TypeScript SDK uses `@solana/kit` 8.5.0. npm installs it and its dependencies from `sdk/ts/package-lock.json`: 47 packages, all under the MIT licence. Their code is not included in this repository.

## 2. Third-party code in the deployed programs

The programs deployed on mainnet and devnet, `curve` and `amm`, are built with open-source Rust crates. The addresses of the programs are in PROGRAMS.md. Most of the crates are under MIT, Apache-2.0, BSD or similar licences; the list is in `THIRD_PARTY_LICENSES/dependencies.md`. Their source is not in this repository, and neither is the programs' own source.

One of them has its own licence.

### Metaplex Token Metadata SDK (`mpl-token-metadata`)

| | |
|---|---|
| Package | `mpl-token-metadata`, version **5.1.2-alpha.2** — "Metaplex Token Metadata SDK" |
| Authors (package metadata) | Metaplex Developers |
| Source | crates.io, checksum `9824d84a8e23b634256591ce2f05b3180f7be5fcd193d939c43764c804aac5ef` |
| Repository | https://github.com/metaplex-foundation/mpl-token-metadata |
| Licence | Metaplex(TM) NFT Open Source License, Version 1.0, Oct. 2022 |
| Licence text | [THIRD_PARTY_LICENSES/mpl-token-metadata-5.1.2-alpha.2/LICENSE](THIRD_PARTY_LICENSES/mpl-token-metadata-5.1.2-alpha.2/LICENSE) — an unmodified copy of the `LICENSE` file shipped with this version (SHA-256 `18f025513b3ad665d57ab359e11ab593f240ecd46b59eb5092ef03418f1bf0f7`) |

**How Mister DEX uses it.**
- It comes in through Anchor's `anchor-spl` 1.2.2 (feature `metadata`), which pins this exact version.
- The deployed `curve` program links it to call Metaplex's own Token Metadata program. It does so only when it creates a token of the optional classic SPL standard, whose metadata is then created immutable.
- Tokens of the default Token-2022 standard do not use it.

**Not modified.** Mister DEX does not copy, patch, vendor or modify this package or any Metaplex code. The package is used as published on crates.io, verified by the checksum above.

The package's source files carry no copyright, patent, trademark or attribution notices of their own, and the package has no `NOTICE` file. Its notice is its licence, which is reproduced unchanged at the path above.

**The Metaplex Token Metadata program** (`metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s`) is Metaplex's own program, deployed by Metaplex and subject to Metaplex's terms. It charges its own protocol fee for creating metadata.

**Trademarks.** "Metaplex" is a trademark of its owner. It is used here only to name the software. Its use does not imply endorsement of Mister DEX.
