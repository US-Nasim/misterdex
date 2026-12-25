# Third-party packages and their licences

The licence column is what each package declares; the package's own licence file is authoritative. This repository ships none of these packages' code.

## npm — the SDK (`sdk/ts/package-lock.json`) — 47 packages

Installed by npm for the TypeScript SDK.

| Package | Version | Licence |
|---|---|---|
| @solana/accounts | 8.5.0 | MIT |
| @solana/addresses | 8.5.0 | MIT |
| @solana/assertions | 8.5.0 | MIT |
| @solana/codecs | 8.5.0 | MIT |
| @solana/codecs-core | 8.5.0 | MIT |
| @solana/codecs-data-structures | 8.5.0 | MIT |
| @solana/codecs-numbers | 8.5.0 | MIT |
| @solana/codecs-strings | 8.5.0 | MIT |
| @solana/errors | 8.5.0 | MIT |
| @solana/fast-stable-stringify | 8.5.0 | MIT |
| @solana/fixed-points | 8.5.0 | MIT |
| @solana/functional | 8.5.0 | MIT |
| @solana/instruction-plans | 8.5.0 | MIT |
| @solana/instructions | 8.5.0 | MIT |
| @solana/keys | 8.5.0 | MIT |
| @solana/kit | 8.5.0 | MIT |
| @solana/nominal-types | 8.5.0 | MIT |
| @solana/offchain-messages | 8.5.0 | MIT |
| @solana/options | 8.5.0 | MIT |
| @solana/plugin-core | 8.5.0 | MIT |
| @solana/plugin-interfaces | 8.5.0 | MIT |
| @solana/program-client-core | 8.5.0 | MIT |
| @solana/programs | 8.5.0 | MIT |
| @solana/promises | 8.5.0 | MIT |
| @solana/rpc | 8.5.0 | MIT |
| @solana/rpc-api | 8.5.0 | MIT |
| @solana/rpc-parsed-types | 8.5.0 | MIT |
| @solana/rpc-spec | 8.5.0 | MIT |
| @solana/rpc-spec-types | 8.5.0 | MIT |
| @solana/rpc-subscriptions | 8.5.0 | MIT |
| @solana/rpc-subscriptions-api | 8.5.0 | MIT |
| @solana/rpc-subscriptions-channel-websocket | 8.5.0 | MIT |
| @solana/rpc-subscriptions-spec | 8.5.0 | MIT |
| @solana/rpc-transformers | 8.5.0 | MIT |
| @solana/rpc-transport-http | 8.5.0 | MIT |
| @solana/rpc-types | 8.5.0 | MIT |
| @solana/signers | 8.5.0 | MIT |
| @solana/subscribable | 8.5.0 | MIT |
| @solana/sysvars | 8.5.0 | MIT |
| @solana/transaction-confirmation | 8.5.0 | MIT |
| @solana/transaction-introspection | 8.5.0 | MIT |
| @solana/transaction-messages | 8.5.0 | MIT |
| @solana/transactions | 8.5.0 | MIT |
| chalk | 5.6.2 | MIT |
| commander | 15.0.0 | MIT |
| undici-types | 8.13.1 | MIT |
| ws | 8.23.0 | MIT |

## Rust — crates of the deployed programs `curve` and `amm` — 293 packages

Every third-party crate the build resolves for the two programs: normal dependencies for all targets. The list may therefore name a few crates that do not end up in the deployed binaries, such as ones for other platforms. Mister DEX's own crates are not listed.

| Package | Version | Licence |
|---|---|---|
| aead | 0.5.2 | MIT OR Apache-2.0 |
| aes | 0.8.4 | MIT OR Apache-2.0 |
| aes-gcm-siv | 0.11.1 | MIT OR Apache-2.0 |
| ahash | 0.8.12 | MIT OR Apache-2.0 |
| allocator-api2 | 0.2.21 | MIT OR Apache-2.0 |
| anchor-attribute-access-control | 1.2.2 | Apache-2.0 |
| anchor-attribute-account | 1.2.2 | Apache-2.0 |
| anchor-attribute-constant | 1.2.2 | Apache-2.0 |
| anchor-attribute-error | 1.2.2 | Apache-2.0 |
| anchor-attribute-event | 1.2.2 | Apache-2.0 |
| anchor-attribute-program | 1.2.2 | Apache-2.0 |
| anchor-derive-accounts | 1.2.2 | Apache-2.0 |
| anchor-derive-serde | 1.2.2 | Apache-2.0 |
| anchor-derive-space | 1.2.2 | Apache-2.0 |
| anchor-lang | 1.2.2 | Apache-2.0 |
| anchor-lang-error | 1.2.2 | Apache-2.0 |
| anchor-lang-idl | 0.1.4 | Apache-2.0 |
| anchor-lang-idl-spec | 0.1.0 | Apache-2.0 |
| anchor-spl | 1.2.2 | Apache-2.0 |
| anchor-syn | 1.2.2 | Apache-2.0 |
| anyhow | 1.0.104 | MIT OR Apache-2.0 |
| arrayref | 0.3.9 | BSD-2-Clause |
| arrayvec | 0.7.8 | MIT OR Apache-2.0 |
| base16ct | 1.0.0 | Apache-2.0 OR MIT |
| base64 | 0.21.7 | MIT OR Apache-2.0 |
| base64 | 0.22.1 | MIT OR Apache-2.0 |
| base64ct | 1.8.3 | Apache-2.0 OR MIT |
| bincode | 1.3.3 | MIT |
| bitflags | 2.13.2 | MIT OR Apache-2.0 |
| blake3 | 1.8.7 | CC0-1.0 OR Apache-2.0 OR Apache-2.0 WITH LLVM-exception |
| block-buffer | 0.10.4 | MIT OR Apache-2.0 |
| block-buffer | 0.12.1 | MIT OR Apache-2.0 |
| borsh | 0.10.4 | MIT OR Apache-2.0 |
| borsh | 1.8.1 | MIT OR Apache-2.0 |
| borsh-derive | 0.10.4 | Apache-2.0 |
| borsh-derive | 1.8.1 | Apache-2.0 |
| borsh-derive-internal | 0.10.4 | Apache-2.0 |
| borsh-schema-derive-internal | 0.10.4 | Apache-2.0 |
| bs58 | 0.5.1 | MIT/Apache-2.0 |
| bumpalo | 3.20.3 | MIT OR Apache-2.0 |
| bv | 0.11.1 | MIT/Apache-2.0 |
| bytemuck | 1.25.2 | Zlib OR Apache-2.0 OR MIT |
| bytemuck_derive | 1.12.1 | Zlib OR Apache-2.0 OR MIT |
| byteorder | 1.5.0 | Unlicense OR MIT |
| bytes | 1.12.1 | MIT |
| cfg-if | 1.0.5 | MIT OR Apache-2.0 |
| cipher | 0.4.4 | MIT OR Apache-2.0 |
| cmov | 0.5.4 | Apache-2.0 OR MIT |
| const-crypto | 0.3.0 | MIT OR Apache-2.0 |
| const-oid | 0.10.2 | Apache-2.0 OR MIT |
| const-oid | 0.9.6 | Apache-2.0 OR MIT |
| constant_time_eq | 0.4.2 | CC0-1.0 OR MIT-0 OR Apache-2.0 |
| cpubits | 0.1.1 | MIT OR Apache-2.0 |
| cpufeatures | 0.2.17 | MIT OR Apache-2.0 |
| cpufeatures | 0.3.1 | MIT OR Apache-2.0 |
| crypto-bigint | 0.7.10 | Apache-2.0 OR MIT |
| crypto-common | 0.1.7 | MIT OR Apache-2.0 |
| crypto-common | 0.2.2 | MIT OR Apache-2.0 |
| ctr | 0.9.2 | MIT OR Apache-2.0 |
| ctutils | 0.4.7 | Apache-2.0 OR MIT |
| curve25519-dalek | 4.1.3 | BSD-3-Clause |
| curve25519-dalek-derive | 0.1.1 | MIT/Apache-2.0 |
| darling | 0.23.0 | MIT |
| darling_core | 0.23.0 | MIT |
| darling_macro | 0.23.0 | MIT |
| der | 0.7.10 | Apache-2.0 OR MIT |
| der | 0.8.3 | Apache-2.0 OR MIT |
| derivation-path | 0.2.0 | MIT OR Apache-2.0 |
| digest | 0.10.7 | MIT OR Apache-2.0 |
| digest | 0.11.3 | MIT OR Apache-2.0 |
| ecdsa | 0.17.0 | Apache-2.0 OR MIT |
| ed25519 | 2.2.3 | Apache-2.0 OR MIT |
| either | 1.19.0 | MIT OR Apache-2.0 |
| elliptic-curve | 0.14.3 | Apache-2.0 OR MIT |
| equivalent | 1.0.3 | Apache-2.0 OR MIT |
| ff | 0.14.0 | MIT/Apache-2.0 |
| fiat-crypto | 0.2.9 | MIT OR Apache-2.0 OR BSD-1-Clause |
| five8 | 1.0.0 | MIT |
| five8_const | 1.0.0 | MIT |
| five8_core | 1.0.0 | MIT |
| fnv | 1.0.7 | Apache-2.0 / MIT |
| foldhash | 0.1.5 | Zlib |
| futures-core | 0.3.34 | MIT OR Apache-2.0 |
| futures-task | 0.3.34 | MIT OR Apache-2.0 |
| futures-util | 0.3.34 | MIT OR Apache-2.0 |
| generic-array | 0.14.7 | MIT |
| getrandom | 0.2.17 | MIT OR Apache-2.0 |
| getrandom | 0.3.4 | MIT OR Apache-2.0 |
| getrandom | 0.4.3 | MIT OR Apache-2.0 |
| group | 0.14.0 | MIT/Apache-2.0 |
| hashbrown | 0.13.2 | MIT OR Apache-2.0 |
| hashbrown | 0.15.5 | MIT OR Apache-2.0 |
| hashbrown | 0.17.1 | MIT OR Apache-2.0 |
| heck | 0.3.3 | MIT OR Apache-2.0 |
| heck | 0.5.0 | MIT OR Apache-2.0 |
| hmac | 0.12.1 | MIT OR Apache-2.0 |
| hmac | 0.13.0 | MIT OR Apache-2.0 |
| hybrid-array | 0.4.15 | MIT OR Apache-2.0 |
| ident_case | 1.0.1 | MIT/Apache-2.0 |
| indexmap | 2.14.2 | Apache-2.0 OR MIT |
| inout | 0.1.4 | MIT OR Apache-2.0 |
| itertools | 0.12.1 | MIT OR Apache-2.0 |
| itoa | 1.0.18 | MIT OR Apache-2.0 |
| js-sys | 0.3.107 | MIT OR Apache-2.0 |
| k256 | 0.14.0 | Apache-2.0 OR MIT |
| kaigan | 0.3.0 | MIT |
| keccak | 0.1.6 | Apache-2.0 OR MIT |
| keccak-const | 0.2.0 | MIT OR Apache-2.0 |
| lazy_static | 1.5.1 | MIT OR Apache-2.0 |
| libc | 0.2.191 | MIT OR Apache-2.0 |
| lock_api | 0.4.14 | MIT OR Apache-2.0 |
| log | 0.4.35 | MIT OR Apache-2.0 |
| memchr | 2.8.3 | Unlicense OR MIT |
| memoffset | 0.9.1 | MIT |
| merlin | 3.0.0 | MIT |
| mpl-token-metadata | 5.1.2-alpha.2 | Metaplex(TM) NFT Open Source License 1.0 — see THIRD-PARTY-NOTICES.md |
| num-bigint | 0.4.8 | MIT OR Apache-2.0 |
| num-derive | 0.3.3 | MIT OR Apache-2.0 |
| num-derive | 0.4.2 | MIT OR Apache-2.0 |
| num-integer | 0.1.47 | MIT OR Apache-2.0 |
| num-traits | 0.2.19 | MIT OR Apache-2.0 |
| num_enum | 0.7.6 | BSD-3-Clause OR MIT OR Apache-2.0 |
| num_enum_derive | 0.7.6 | BSD-3-Clause OR MIT OR Apache-2.0 |
| once_cell | 1.21.4 | MIT OR Apache-2.0 |
| opaque-debug | 0.3.1 | MIT OR Apache-2.0 |
| parking_lot | 0.12.5 | MIT OR Apache-2.0 |
| parking_lot_core | 0.9.12 | MIT OR Apache-2.0 |
| pastey | 0.2.3 | MIT OR Apache-2.0 |
| pbkdf2 | 0.11.0 | MIT OR Apache-2.0 |
| percent-encoding | 2.3.2 | MIT OR Apache-2.0 |
| pin-project-lite | 0.2.17 | Apache-2.0 OR MIT |
| pkcs8 | 0.10.2 | Apache-2.0 OR MIT |
| pkcs8 | 0.11.0 | Apache-2.0 OR MIT |
| polyval | 0.6.2 | Apache-2.0 OR MIT |
| ppv-lite86 | 0.2.21 | MIT OR Apache-2.0 |
| primefield | 0.14.0 | Apache-2.0 OR MIT |
| primeorder | 0.14.0 | Apache-2.0 OR MIT |
| proc-macro-crate | 0.1.5 | Apache-2.0/MIT |
| proc-macro-crate | 3.5.0 | MIT OR Apache-2.0 |
| proc-macro2 | 1.0.107 | MIT OR Apache-2.0 |
| qstring | 0.7.2 | MIT |
| quote | 1.0.47 | MIT OR Apache-2.0 |
| r-efi | 5.3.0 | MIT OR Apache-2.0 OR LGPL-2.1-or-later |
| r-efi | 6.0.0 | MIT OR Apache-2.0 OR LGPL-2.1-or-later |
| rand | 0.10.3 | MIT OR Apache-2.0 |
| rand | 0.8.8 | MIT OR Apache-2.0 |
| rand | 0.9.5 | MIT OR Apache-2.0 |
| rand_chacha | 0.3.1 | MIT OR Apache-2.0 |
| rand_chacha | 0.9.0 | MIT OR Apache-2.0 |
| rand_core | 0.10.1 | MIT OR Apache-2.0 |
| rand_core | 0.6.4 | MIT OR Apache-2.0 |
| rand_core | 0.9.5 | MIT OR Apache-2.0 |
| redox_syscall | 0.5.18 | MIT |
| rfc6979 | 0.6.0 | Apache-2.0 OR MIT |
| rustversion | 1.0.23 | MIT OR Apache-2.0 |
| scopeguard | 1.2.0 | MIT OR Apache-2.0 |
| sec1 | 0.8.1 | Apache-2.0 OR MIT |
| serde | 1.0.229 | MIT OR Apache-2.0 |
| serde-big-array | 0.5.1 | MIT OR Apache-2.0 |
| serde_bytes | 0.11.19 | MIT OR Apache-2.0 |
| serde_core | 1.0.229 | MIT OR Apache-2.0 |
| serde_derive | 1.0.229 | MIT OR Apache-2.0 |
| serde_json | 1.0.154 | MIT OR Apache-2.0 |
| serdect | 0.4.3 | Apache-2.0 OR MIT |
| sha2 | 0.10.9 | MIT OR Apache-2.0 |
| sha2 | 0.11.1 | MIT OR Apache-2.0 |
| sha2-const-stable | 0.1.0 | MIT OR Apache-2.0 |
| sha3 | 0.10.9 | MIT OR Apache-2.0 |
| signature | 2.2.0 | Apache-2.0 OR MIT |
| signature | 3.0.0 | Apache-2.0 OR MIT |
| slab | 0.4.12 | MIT |
| smallvec | 1.16.4 | MIT OR Apache-2.0 |
| solana-account-info | 3.1.1 | Apache-2.0 |
| solana-address | 1.1.0 | Apache-2.0 |
| solana-address | 2.7.0 | Apache-2.0 |
| solana-address-lookup-table-interface | 3.2.0 | Apache-2.0 |
| solana-atomic-u64 | 3.0.1 | Apache-2.0 |
| solana-big-mod-exp | 3.0.0 | Apache-2.0 |
| solana-blake3-hasher | 3.1.0 | Apache-2.0 |
| solana-borsh | 3.0.2 | Apache-2.0 |
| solana-clock | 3.2.1 | Apache-2.0 |
| solana-clock | 4.0.0 | Apache-2.0 |
| solana-cpi | 3.1.0 | Apache-2.0 |
| solana-curve25519 | 3.1.14 | Apache-2.0 |
| solana-define-syscall | 3.0.0 | Apache-2.0 |
| solana-define-syscall | 4.0.1 | Apache-2.0 |
| solana-define-syscall | 5.3.0 | Apache-2.0 |
| solana-derivation-path | 3.0.0 | Apache-2.0 |
| solana-ed25519 | 0.2.4 | BSD-3-Clause |
| solana-epoch-rewards | 3.2.0 | Apache-2.0 |
| solana-epoch-schedule | 3.3.0 | Apache-2.0 |
| solana-epoch-stake | 3.0.1 | Apache-2.0 |
| solana-example-mocks | 3.0.0 | Apache-2.0 |
| solana-feature-gate-interface | 3.1.0 | Apache-2.0 |
| solana-fee-calculator | 3.3.0 | Apache-2.0 |
| solana-get-sysvar | 1.0.0 | Apache-2.0 |
| solana-hash | 3.1.0 | Apache-2.0 |
| solana-hash | 4.6.0 | Apache-2.0 |
| solana-instruction | 3.5.1 | Apache-2.0 |
| solana-instruction | 4.0.0 | Apache-2.0 |
| solana-instruction-error | 2.5.0 | Apache-2.0 |
| solana-instructions-sysvar | 3.0.1 | Apache-2.0 |
| solana-invoke | 0.5.1 | MIT OR Apache-2.0 |
| solana-keccak-hasher | 3.1.0 | Apache-2.0 |
| solana-last-restart-slot | 3.2.0 | Apache-2.0 |
| solana-loader-v3-interface | 6.1.1 | Apache-2.0 |
| solana-message | 3.1.0 | Apache-2.0 |
| solana-msg | 3.1.0 | Apache-2.0 |
| solana-native-token | 3.0.0 | Apache-2.0 |
| solana-nonce | 3.3.0 | Apache-2.0 |
| solana-nullable | 1.3.0 | Apache-2.0 |
| solana-program | 3.0.0 | Apache-2.0 |
| solana-program-entrypoint | 3.1.1 | Apache-2.0 |
| solana-program-error | 3.0.1 | Apache-2.0 |
| solana-program-memory | 3.1.0 | Apache-2.0 |
| solana-program-option | 3.1.0 | Apache-2.0 |
| solana-program-pack | 3.1.0 | Apache-2.0 |
| solana-pubkey | 3.0.0 | Apache-2.0 |
| solana-pubkey | 4.3.0 | Apache-2.0 |
| solana-rent | 3.1.0 | Apache-2.0 |
| solana-sanitize | 3.0.1 | Apache-2.0 |
| solana-sdk-ids | 3.1.0 | Apache-2.0 |
| solana-sdk-macro | 3.0.1 | Apache-2.0 |
| solana-secp256k1-recover | 3.3.1 | Apache-2.0 |
| solana-seed-derivable | 3.0.0 | Apache-2.0 |
| solana-seed-phrase | 3.0.0 | Apache-2.0 |
| solana-serde-varint | 3.0.1 | Apache-2.0 |
| solana-serialize-utils | 3.1.2 | Apache-2.0 |
| solana-sha256-hasher | 3.1.0 | Apache-2.0 |
| solana-short-vec | 3.3.0 | Apache-2.0 |
| solana-signature | 3.5.2 | Apache-2.0 |
| solana-signer | 3.0.1 | Apache-2.0 |
| solana-slot-hashes | 3.2.0 | Apache-2.0 |
| solana-slot-history | 3.2.0 | Apache-2.0 |
| solana-stable-layout | 3.0.1 | Apache-2.0 |
| solana-stake-interface | 2.0.2 | Apache-2.0 |
| solana-system-interface | 2.0.0 | Apache-2.0 |
| solana-system-interface | 3.3.0 | Apache-2.0 |
| solana-sysvar | 3.1.1 | Apache-2.0 |
| solana-sysvar-id | 3.1.0 | Apache-2.0 |
| solana-transaction-error | 3.4.0 | Apache-2.0 |
| solana-zero-copy | 1.3.0 | Apache-2.0 |
| solana-zk-sdk | 4.0.0 | Apache-2.0 |
| spki | 0.7.3 | Apache-2.0 OR MIT |
| spki | 0.8.1 | Apache-2.0 OR MIT |
| spl-associated-token-account-interface | 2.0.0 | Apache-2.0 |
| spl-discriminator | 0.5.2 | Apache-2.0 |
| spl-discriminator-derive | 0.2.0 | Apache-2.0 |
| spl-discriminator-syn | 0.2.1 | Apache-2.0 |
| spl-pod | 0.7.4 | Apache-2.0 |
| spl-token-2022-interface | 2.1.0 | Apache-2.0 |
| spl-token-confidential-transfer-proof-extraction | 0.5.1 | Apache-2.0 |
| spl-token-confidential-transfer-proof-generation | 0.5.1 | Apache-2.0 |
| spl-token-group-interface | 0.7.2 | Apache-2.0 |
| spl-token-interface | 2.0.0 | Apache-2.0 |
| spl-token-metadata-interface | 0.8.0 | Apache-2.0 |
| spl-type-length-value | 0.9.1 | Apache-2.0 |
| strsim | 0.11.1 | MIT |
| subtle | 2.6.1 | BSD-3-Clause |
| syn | 1.0.109 | MIT OR Apache-2.0 |
| syn | 2.0.119 | MIT OR Apache-2.0 |
| syn | 3.0.9 | MIT OR Apache-2.0 |
| thiserror | 1.0.69 | MIT OR Apache-2.0 |
| thiserror | 2.0.21 | MIT OR Apache-2.0 |
| thiserror-impl | 1.0.69 | MIT OR Apache-2.0 |
| thiserror-impl | 2.0.21 | MIT OR Apache-2.0 |
| tinyvec | 1.13.3 | Zlib OR Apache-2.0 OR MIT |
| toml | 0.5.11 | MIT/Apache-2.0 |
| toml_datetime | 1.1.2+spec-1.1.0 | MIT OR Apache-2.0 |
| toml_edit | 0.25.17+spec-1.1.0 | MIT OR Apache-2.0 |
| toml_parser | 1.1.5+spec-1.1.0 | MIT OR Apache-2.0 |
| typenum | 1.20.1 | MIT OR Apache-2.0 |
| unicode-ident | 1.0.27 | (MIT OR Apache-2.0) AND Unicode-3.0 |
| unicode-segmentation | 1.13.3 | MIT OR Apache-2.0 |
| universal-hash | 0.5.1 | MIT OR Apache-2.0 |
| uriparse | 0.6.4 | MIT |
| wasi | 0.11.1+wasi-snapshot-preview1 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| wasip2 | 1.0.4+wasi-0.2.12 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| wasm-bindgen | 0.2.130 | MIT OR Apache-2.0 |
| wasm-bindgen-macro | 0.2.130 | MIT OR Apache-2.0 |
| wasm-bindgen-macro-support | 0.2.130 | MIT OR Apache-2.0 |
| wasm-bindgen-shared | 0.2.130 | MIT OR Apache-2.0 |
| wincode | 0.6.3 | Apache-2.0 |
| wincode-derive | 0.5.1 | Apache-2.0 |
| windows-link | 0.2.1 | MIT OR Apache-2.0 |
| winnow | 1.0.4 | MIT |
| wit-bindgen | 0.57.1 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| wnaf | 0.14.1 | Apache-2.0 OR MIT |
| zerocopy | 0.8.63 | BSD-2-Clause OR Apache-2.0 OR MIT |
| zerocopy-derive | 0.8.63 | BSD-2-Clause OR Apache-2.0 OR MIT |
| zeroize | 1.9.1 | Apache-2.0 OR MIT |
| zeroize_derive | 1.5.0 | Apache-2.0 OR MIT |
| zmij | 1.0.23 | MIT |
