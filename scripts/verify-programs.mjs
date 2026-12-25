// Independent check of the Mister DEX programs, straight from a Solana RPC node.
// No dependencies, no keys, read-only: it signs and sends nothing.
//
//   node scripts/verify-programs.mjs                         mainnet, public RPC
//   node scripts/verify-programs.mjs devnet
//   node scripts/verify-programs.mjs mainnet <your-rpc-url>
//
// It reads the chain and compares it with the facts published in PROGRAMS.md:
//   1. both programs exist, are executable and belong to the upgradeable loader;
//   2. the slot of the last deployment, so any later upgrade shows up here;
//   3. the SHA-256 of the deployed code;
//   4. the upgrade authority is vault 0 of the published governance multisig
//      (the address is derived here, not taken from this file);
//   5. the multisig's threshold, number of members and time lock (Squads V4);
//   6. the curve program's Global account: network, fee rates, pause state.
// A mismatch after an announced upgrade is expected until this file is updated.
import { createHash } from "node:crypto";

const NETWORKS = {
  mainnet: {
    rpc: "https://api.mainnet-beta.solana.com",
    genesis: "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d",
    code: 2,
    multisig: "8Bi8SM8pb7nXY5sp3rWK4mZrfqN3jNddhEjAzS9jQ94n",
    timeLock: 259_200,
    programs: [
      { name: "curve", id: "7dwpfWpemU538C39TDfua9HshwuVmeYqt8Qv4d7p9RSN", slot: 485193287, bytes: 718392, sha256: "80bf771ef2340c353f6ffed5682e22239b1901281b1c0ccd0cc3c66dc6a38d88" },
      { name: "amm", id: "DpN6ZkCMy3MfeuENgLrPwir37XqATq2Y8RJeunezKSdP", slot: 485194671, bytes: 329720, sha256: "96fcfb4406ce2aa425eb610582f011fe18ce9e323f8b13aa091637b3d995a229" },
    ],
  },
  devnet: {
    rpc: "https://api.devnet.solana.com",
    genesis: "EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG",
    code: 1,
    multisig: "DounZTxF3WkR2GXqGJiZiHDhU9e1P2EHkki8yAdzPjDD",
    timeLock: 0,
    programs: [
      { name: "curve", id: "Egmr4AqoiHqmT7W5jP1X5d6ppLHpDoKYjx3Tp9CNTeUd", slot: 531370306, bytes: 718688, sha256: "365087aabbe3d35444fe68e90fe3d7bacb6f29bcde1fb83389488aff0242d159" },
      { name: "amm", id: "2PMRUsLxj2HHJV1KTH5Y4pUPLijWWbtN5GihajNrKiS9", slot: 531367997, bytes: 329720, sha256: "d31d92fd27f8a98dba1b00279e4923d919e2fb17a952eb0818fd5bd782185e02" },
    ],
  },
};
const LOADER = "BPFLoaderUpgradeab1e11111111111111111111111";
const SQUADS = "SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf";

// ---------- base58 and program-derived addresses ----------

const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function encode58(b) {
  let n = BigInt("0x" + (Buffer.from(b).toString("hex") || "0")), s = "";
  for (; n > 0n; n /= 58n) s = B58[Number(n % 58n)] + s;
  for (const x of b) { if (x) break; s = "1" + s; }
  return s;
}
function decode58(s) {
  let n = 0n;
  for (const c of s) n = n * 58n + BigInt(B58.indexOf(c));
  return Buffer.from(n.toString(16).padStart(64, "0"), "hex");
}
const P = 2n ** 255n - 19n;
const mod = (a) => ((a % P) + P) % P;
function pow(b, e) {
  let r = 1n;
  for (b = mod(b); e > 0n; e >>= 1n, b = mod(b * b)) if (e & 1n) r = mod(r * b);
  return r;
}
const D = mod(-121665n * pow(121666n, P - 2n));
/// Is this a point of ed25519? A program-derived address must not be one.
function onCurve(h) {
  const y = BigInt("0x" + Buffer.from(h).reverse().toString("hex")) & ((1n << 255n) - 1n);
  const y2 = mod(y * y);
  const x2 = mod((y2 - 1n) * pow(D * y2 + 1n, P - 2n));
  return x2 === 0n || pow(x2, (P - 1n) / 2n) === 1n;
}
const sha = (...parts) => createHash("sha256").update(Buffer.concat(parts)).digest();
function pda(program, seeds) {
  for (let bump = 255; bump >= 0; bump--) {
    const h = sha(...seeds, Buffer.from([bump]), decode58(program), Buffer.from("ProgramDerivedAddress"));
    if (!onCurve(h)) return encode58(h);
  }
  throw new Error("no address");
}

// ---------- the check ----------

const [name = "mainnet", url] = process.argv.slice(2);
const net = NETWORKS[name];
if (!net) throw new Error("usage: verify-programs.mjs [mainnet|devnet] [rpc-url]");

async function rpc(method, params) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url ?? net.rpc, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });
      const j = await r.json();
      if (j.result !== undefined) return j.result;
      throw new Error(j.error?.message ?? `HTTP ${r.status}`);
    } catch (e) {
      if (i === 5) throw new Error(`${method}: ${e.message}`);
      await new Promise((s) => setTimeout(s, 1500 * (i + 1)));
    }
  }
}
async function account(a) {
  const { value } = await rpc("getAccountInfo", [a, { encoding: "base64", commitment: "finalized" }]);
  return value ? { owner: value.owner, executable: value.executable, data: Buffer.from(value.data[0], "base64") } : null;
}

let failed = 0;
const check = (what, ok, got) => {
  if (!ok) failed++;
  console.log(`${ok ? "OK  " : "FAIL"} ${what}${got === undefined ? "" : `: ${got}`}`);
};

console.log(`Mister DEX programs on Solana ${name}`);
const genesis = await rpc("getGenesisHash", []);
check("network (genesis hash)", genesis === net.genesis, genesis);
const vault = pda(SQUADS, [Buffer.from("multisig"), decode58(net.multisig), Buffer.from("vault"), Buffer.from([0])]);

for (const p of net.programs) {
  console.log(`\n${p.name}  ${p.id}`);
  const a = await account(p.id);
  check("deployed, executable, upgradeable loader", !!a && a.executable && a.owner === LOADER);
  if (!a) continue;
  const d = (await account(encode58(a.data.subarray(4, 36)))).data;
  const slot = Number(d.readBigUInt64LE(4));
  check("slot of the last deployment", slot === p.slot, slot);
  const time = await rpc("getBlockTime", [slot]).catch(() => null);
  if (time) console.log(`     time of that slot: ${new Date(time * 1000).toISOString()}`);
  const code = d.subarray(45);
  const hash = createHash("sha256").update(code.subarray(0, p.bytes)).digest("hex");
  check(`SHA-256 of the code (${p.bytes} bytes)`, hash === p.sha256 && code.subarray(p.bytes).every((x) => x === 0), hash);
  const authority = d[12] === 1 ? encode58(d.subarray(13, 45)) : "none (immutable)";
  check("upgrade authority = vault 0 of the governance multisig", authority === vault, authority);
}

console.log(`\ngovernance multisig  ${net.multisig}`);
const m = await account(net.multisig);
check("Squads V4 account", m?.owner === SQUADS);
if (m) {
  const threshold = m.data.readUInt16LE(72), timeLock = m.data.readUInt32LE(74);
  const members = m.data.readUInt32LE(94 + (m.data[94] ? 33 : 1) + 1);
  check("threshold", threshold === 2 && members === 3, `${threshold} of ${members}`);
  check("time lock", timeLock === net.timeLock, `${timeLock / 3600} hours`);
}

const curve = net.programs[0].id;
const global = pda(curve, [Buffer.from("global")]);
console.log(`\nGlobal account of the curve program  ${global}`);
const g = await account(global);
check("exists, owned by the curve program", g?.owner === curve);
if (g) {
  const now = Date.now() / 1000;
  const buys = Number(g.data.readBigInt64LE(280)), full = Number(g.data.readBigInt64LE(288));
  check("network code", g.data[11] === net.code, g.data[11]);
  check("config authority = the same governance vault", encode58(g.data.subarray(12, 44)) === vault);
  console.log(`     curve fees of new tokens: platform ${g.data.readUInt16LE(268) / 100}%, creator ${g.data.readUInt16LE(270) / 100}%`);
  console.log(`     pause: ${now < full ? "full stop" : now < buys ? "buys paused" : "none"}`);
}

console.log(`\n${failed ? `${failed} check(s) FAILED` : "All checks passed"}`);
process.exitCode = failed ? 1 : 0;
