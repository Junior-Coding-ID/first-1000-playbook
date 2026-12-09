// The First $1,000 Playbook — v-next (Marketplace Q revisi, FASE 2 REPLACE)
// Node 22 stdlib only. Reads entry.txt, guards it, writes stdout + <outDir>/entry.txt.
// outDir = $MAKEFUN_OUTPUT_DIR bila diset, fallback /output (direktori grader).
// Chunk 1: I/O + guards + resolusi direktori output. Chunk 2 (pesan berikut):
// self-check baca-balik byte-for-byte + entry point.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ENTRY_PATH = join(HERE, "entry.txt");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

export function loadEntry(): string {
  const text = readFileSync(ENTRY_PATH, "utf-8");
  return text;
}

export function guardEntry(text: string): void {
  if (text.length === 0) throw new Error("entry.txt kosong");
  if (text.length > 900)
    throw new Error(`entry ${text.length} karakter > 900`);
  if (text.endsWith("\n") || text.endsWith("\r"))
    throw new Error("entry tidak boleh berakhir dengan newline");
  if (text.includes("\n\n") || text.trim() !== text)
    throw new Error("entry harus 1 blok tanpa baris kosong / spasi pinggir");
}

export function resolveOutDir(): string {
  return OUT_DIR;
}

export function resolveOutPath(): string {
  return OUT_PATH;
}

// Chunk 2: self-check baca-balik byte-for-byte + entry point.
export function selfCheck(text: string): void {
  if (!existsSync(OUT_PATH))
    throw new Error(`${OUT_PATH} tidak ada`);
  const back = readFileSync(OUT_PATH);
  const orig = Buffer.from(text, "utf-8");
  if (!back.equals(orig)) {
    throw new Error(
      `self-check gagal: ${OUT_PATH} tidak byte-identik dengan entry.txt`
    );
  }
  if (back.length !== orig.length)
    throw new Error("self-check gagal: panjang byte output berubah");
}

function main(): void {
  const text = loadEntry();
  guardEntry(text);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, text, "utf-8");
  selfCheck(text);
  process.stdout.write(text);
}

main();
