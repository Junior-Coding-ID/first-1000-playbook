import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hari 1: AI agent mencari 300 toko marketplace dengan ≥80 SKU dan listing bermasalah; kirim audit 5 SKU publik + demo CSV. Pembayar: pemilik toko. Modal awal Rp0 (laptop, Sheets); Rp500.000 biaya kerja/AI dari deposit. Paket Rp5,5 juta/80 SKU: judul berbasis kata kunci pemilik, atribut/variasi, deskripsi, FAQ, CSV impor, daftar data yang perlu dikonfirmasi; tanpa janji ranking/penjualan. Hari 2: demo 15 menit, cek 10 baris CSV anonim, invoice; deposit 50% BI-FAST. Hari 3-6: agent merapikan 80 SKU/toko; saya cek 320 baris dan field wajib; klien mengunggah sendiri. Hari 7: satu revisi, serah terima, pelunasan. Funnel: 300→24 balasan (8%)→12 demo (50%)→4 klien (33%). Hitung: 4×Rp5,5jt−Rp500rb ops−Rp110rb buffer (0,5%)=Rp21,39jt ≈US$1.163 (Rp18.400/US$). Minta izin atas atribut/foto yang tak sah ditandai untuk konfirmasi. Kontak bisnis publik; satu follow-up.";

function resolveOutDir(): string {
  const argv = process.argv.slice(2);
  const flagIndex = argv.indexOf("--output");
  if (flagIndex !== -1 && argv[flagIndex + 1]) {
    const target = argv[flagIndex + 1];
    return target.endsWith("/entry.txt")
      ? target.slice(0, -"/entry.txt".length)
      : target;
  }
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    return envDir;
  }
  return "/output";
}

function main(): void {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    console.error("mismatch: read-back differs from ENTRY");
    process.exit(1);
  }
  console.error(`verified byte-for-byte: ${outPath}`);
}

main();
