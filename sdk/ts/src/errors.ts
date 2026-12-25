// Program error codes (the `errors` of sdk/idl/curve.json; the pool program uses the same list).

export const PROGRAM_ERRORS: Record<number, string> = {
  6000: "MathOverflow",
  6001: "ZeroAmount",
  6002: "CurveComplete",
  6003: "InsufficientLiquidity",
  6004: "FeeTooHigh",
  6005: "Slippage",
  6006: "InvalidState",
  6007: "BuysPaused",
  6008: "FullStop",
  6009: "CurveNotComplete",
  6010: "AlreadyMigrated",
  6011: "Unauthorized",
  6012: "InvalidSupplyOption",
  6013: "InvalidTokenProgram",
  6014: "ForbiddenExtension",
  6015: "InvalidAuthorSignature",
  6016: "IntentExpired",
  6017: "TermsChanged",
  6018: "InvalidAccount",
  6019: "VaultUnderfunded",
  6020: "PauseTooLong",
  6021: "PauseRateLimited",
  6022: "PauseAlreadyActive",
  6023: "NotPaused",
  6024: "ParamsOutOfBounds",
  6025: "InvalidMetadata",
  6026: "InvalidQuoteMint",
  6027: "NothingToClaim",
  6028: "BelowMinimumBuy",
  6029: "BuyoutNotByAuthor",
  6030: "BuyoutIncomplete",
  6031: "BuyoutSpendLimit",
  6032: "BuyoutMigrateMissing",
  6033: "NoPendingChange",
  6034: "MigrationFundLow",
  6035: "FundMinimum",
  6036: "MigrationFundMissing",
  6037: "PlatformVaultNotReady",
  6038: "NothingToSweep",
  6039: "FirstBuyMigrateMissing",
};

/// Program error name from a transaction error (`{"InstructionError":[i,{"Custom":n}]}`).
export function programErrorName(err: unknown): string | null {
  const ie = (err as { InstructionError?: [unknown, unknown] } | null)?.InstructionError;
  const raw = (ie?.[1] as { Custom?: number | bigint } | undefined)?.Custom;
  const custom = typeof raw === "bigint" ? Number(raw) : raw;
  return typeof custom === "number" ? (PROGRAM_ERRORS[custom] ?? `Custom ${custom}`) : null;
}
