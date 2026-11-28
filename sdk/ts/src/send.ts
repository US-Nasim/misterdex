// A minimal sender for scripts and bots: sign with a `@solana/kit` key pair,
// send, wait for confirmation, and report the program error by name. Wallet
// apps sign the bytes of `buildTransaction` themselves instead.

import {
  getBase64EncodedWireTransaction,
  getTransactionDecoder,
  signTransaction,
  type Address,
  type GetBlockHeightApi,
  type GetLatestBlockhashApi,
  type GetSignatureStatusesApi,
  type Instruction,
  type Rpc,
  type SendTransactionApi,
} from "@solana/kit";
import { PROGRAM_ERRORS, programErrorName } from "./errors.ts";
import { buildTransaction } from "./tx.ts";

type SendRpc = Rpc<GetLatestBlockhashApi & SendTransactionApi & GetSignatureStatusesApi & GetBlockHeightApi>;

export class SendError extends Error {
  code: string | null;
  constructor(code: string | null, detail: string) {
    super(code ? `${code}: ${detail}` : detail);
    this.code = code;
  }
}

/// The program error inside a `@solana/kit` error (preflight failures carry
/// the instruction error as `cause` with `context.code`).
export function customCodeName(e: unknown): string | null {
  for (let x = e as { context?: { code?: unknown }; cause?: unknown } | undefined, i = 0; x && i < 6; i++, x = x.cause as typeof x) {
    if (typeof x.context?.code === "number") return PROGRAM_ERRORS[x.context.code] ?? `Custom ${x.context.code}`;
  }
  return null;
}

export async function sendAndConfirm(rpc: SendRpc, payer: Address, keyPairs: CryptoKeyPair[], ixs: Instruction[]): Promise<string> {
  const { value: bh } = await rpc.getLatestBlockhash({ commitment: "confirmed" }).send();
  const unsigned = getTransactionDecoder().decode(buildTransaction(payer, bh, ixs));
  const signed = await signTransaction(keyPairs, unsigned);
  const wire = getBase64EncodedWireTransaction(signed);
  let sig: Awaited<ReturnType<ReturnType<SendRpc["sendTransaction"]>["send"]>>;
  try {
    sig = await rpc.sendTransaction(wire, { encoding: "base64", preflightCommitment: "confirmed" }).send();
  } catch (e) {
    throw new SendError(customCodeName(e), String((e as Error).message ?? e));
  }
  for (;;) {
    const { value } = await rpc.getSignatureStatuses([sig]).send();
    const st = value[0];
    if (st?.err) throw new SendError(programErrorName(st.err), JSON.stringify(st.err));
    if (st && (st.confirmationStatus === "confirmed" || st.confirmationStatus === "finalized")) return sig;
    if ((await rpc.getBlockHeight({ commitment: "confirmed" }).send()) > bh.lastValidBlockHeight) throw new SendError(null, "expired before confirmation");
    await new Promise((r) => setTimeout(r, 400));
  }
}
