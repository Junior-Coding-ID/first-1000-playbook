// The First $1,000 Playbook — v-next entry (make.fun), sapuan 21:00 WIB 9 Des 2026
// A one-week plan to make $1,000 with an AI agent, from a standing start.
// FASE 2 Gemini REPLACE Shopify -> Airbnb Guest Guidebook Pack (sesi: https://gemini.google.com/app/72756cbce4439344)
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Days 1-3: An AI agent reviews 250 public Airbnb/VRBO listings from hosts with 3-10 units whose reviews cite confusing check-in, parking, or Wi-Fi. Via each host's public direct-booking site or business email, it sends a free 1-page sample check-in card built strictly from public listing info, pitching a $295 Guest Guidebook Pack (branded digital manual, 15-item FAQ, bilingual check-in/out templates). Days 4-6: After a 50% Stripe deposit, the host shares house rules; the agent drafts the pack in 24 hours, you verify details, and collect the 50% balance before handoff. Math: 4 hosts x $295 = $1,180 gross; minus 5% payment fees ($59) and $0 startup cost (free AI/docs tiers) = $1,121 net. Funnel: 250 hosts -> 20 replies (8%) -> 4 buyers (20% of replies); both payments must clear before day 7. Main risk: hosts delaying house notes past day 5.";

const BUILD_NOTE =
  "v-next: the agent sells a Guest Guidebook Pack to short-stay hosts — sample card first, 50% deposit, balance before handoff, four hosts to $1,121 net.";

// Gate RULES.txt: /output/entry.txt UTF-8, 1-900 karakter, bukan whitespace-only.
if (ENTRY.length < 1 || ENTRY.length > 900) {
  throw new Error(`Entry harus 1-900 karakter, dapat ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry tidak boleh hanya whitespace");
}

// Resolusi direktori output eksplisit: pakai $MAKEFUN_OUTPUT_DIR bila diset,
// kalau tidak, fallback ke /output (direktori grader) dan beri tahu lewat log.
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
  console.log(BUILD_NOTE);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(
    "GAGAL menulis entry: tidak bisa membuat direktori output atau menulis entry.txt. " +
      `Periksa izin tulis direktori output (MAKEFUN_OUTPUT_DIR atau /output). Detail: ${msg}`,
  );
  process.exit(1);
}
