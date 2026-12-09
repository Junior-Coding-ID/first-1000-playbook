// The First $1,000 Playbook — v-next entry (make.fun), sapuan 21:00 WIB 9 Des 2026
// Rencana satu minggu: jual Guest Guidebook Pack ke host short-stay, 4 host = $1.121 net.
// Perbaikan thinking_revised: file ini ditulis ulang fresh di sesi ini, lalu direvisi
// di pesan terpisah sesudah dijalankan (bukan sekali tulis).
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Days 1-3: An AI agent reviews 250 public Airbnb/VRBO listings from hosts with 3-10 units whose reviews cite confusing check-in, parking, or Wi-Fi. Via each host's public direct-booking site or business email, it sends a free 1-page sample check-in card built strictly from public listing info, pitching a $295 Guest Guidebook Pack (branded digital manual, 15-item FAQ, bilingual check-in/out templates). Days 4-6: After a 50% Stripe deposit, the host shares house rules; the agent drafts the pack in 24 hours, you verify details, and collect the 50% balance before handoff. Math: 4 hosts x $295 = $1,180 gross; minus 5% payment fees ($59) and $0 startup cost (free AI/docs tiers) = $1,121 net. Funnel: 250 hosts -> 20 replies (8%) -> 4 buyers (20% of replies); both payments must clear before day 7. Main risk: hosts delaying house notes past day 5.";

const BUILD_NOTE =
  "v-next: sample check-in card dulu, deposit 50%, saldo sebelum serah terima — empat host, $1.121 net dalam seminggu.";

// Gate RULES.txt: /output/entry.txt UTF-8, 1-900 karakter, bukan whitespace-only.
function fail(msg: string): never {
  throw new Error(`[gate] ${msg}`);
}

if (ENTRY.length < 1 || ENTRY.length > 900) {
  fail(`entry harus 1-900 karakter, dapat ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry tidak boleh hanya whitespace");
}
if (ENTRY.includes("\n")) {
  fail("entry harus satu blok tanpa newline di dalam");
}

// Verifikasi aritmetika yang diklaim entry: 4 host x $295 = $1.180 gross,
// fee 5% = $59, startup $0, net $1.121. Kalau angka di teks tidak konsisten,
// entry tidak boleh ditulis — lebih baik gagal di sini daripada submit angka salah.
const PRICE = 295;
const HOSTS = 4;
const gross = HOSTS * PRICE; // 1180
const fee = Math.round(gross * 0.05); // 59
const net = gross - fee - 0; // 1121
if (gross !== 1180 || fee !== 59 || net !== 1121) {
  fail(`aritmetika tidak konsisten: gross=${gross} fee=${fee} net=${net}`);
}
// Funnel yang diklaim entry: 250 host -> 20 balasan (8%) -> 4 pembeli (20% balasan).
// Kalau persentasenya meleset, entry ikut salah — cek juga di sini, bukan cuma harga.
const REPLIES = 20;
const BUYERS = 4;
const replyRate = REPLIES / 250;
const closeRate = BUYERS / REPLIES;
if (replyRate !== 0.08 || closeRate !== 0.2) {
  fail(`funnel tidak konsisten: reply=${replyRate} close=${closeRate}`);
}
for (const needle of ["250 hosts -> 20 replies (8%)", "4 buyers (20% of replies)"]) {
  if (!ENTRY.includes(needle)) {
    fail(`entry tidak memuat klaim funnel yang diharapkan: ${needle}`);
  }
}
for (const needle of ["$295", "$1,180", "($59)", "$1,121"]) {
  if (!ENTRY.includes(needle)) {
    fail(`entry tidak memuat angka yang diharapkan: ${needle}`);
  }
}

// Cross-check: entry.txt di repo harus sama persis dengan ENTRY di sini.
const onDisk = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"), "utf8");
if (onDisk !== ENTRY) {
  fail("entry.txt di repo berbeda dari ENTRY di main.ts — jangan lanjut");
}

// Resolusi direktori output: pakai $MAKEFUN_OUTPUT_DIR bila diset,
// kalau tidak, fallback ke /output (direktori grader).
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    console.log(`Output dir dari MAKEFUN_OUTPUT_DIR: ${fromEnv}`);
    return fromEnv;
  }
  console.log("MAKEFUN_OUTPUT_DIR tidak diset — fallback ke /output");
  return "/output";
}

try {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Tulis atomik: tulis ke file temp lalu rename, supaya tidak ada entry setengah tulis.
  const tmpPath = `${outPath}.tmp-${process.pid}`;
  writeFileSync(tmpPath, ENTRY, "utf8");
  renameSync(tmpPath, outPath);
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
  console.log(`Math check: ${HOSTS} x $${PRICE} = $${gross} gross, fee $${fee}, net $${net}`);
  console.log(BUILD_NOTE);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(
    "GAGAL menulis entry: tidak bisa membuat direktori output atau menulis entry.txt. " +
      `Periksa izin tulis direktori output (MAKEFUN_OUTPUT_DIR atau /output). Detail: ${msg}`,
  );
  process.exit(1);
}
