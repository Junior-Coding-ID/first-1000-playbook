# BUKTI-SUBMIT — First $1,000 Playbook v-next (Marketplace Q revisi)

Bounty: https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519
Build dir: `~/workspace/bounty-01h00-10des/first-1000-vnext-build/`
Repo GitHub (existing, repo L): Junior-Coding-ID/first-1000-playbook
Entry sebelumnya (L, Airbnb Guidebook, 849 kar): R2 #1.101/3.983, 479.263.
Final R3 cutoff: 10 Des 2026 08:00 WIB. Pot $2, 8 tempat berbayar.

## FINAL LOCK v-next (verbatim, 1 blok)
Hari 1: AI agent mencari 300 toko marketplace dengan ≥80 SKU dan listing bermasalah; kirim audit 5 SKU publik + demo CSV. Pembayar: pemilik toko. Modal awal Rp0 (laptop, Sheets); Rp500.000 biaya kerja/AI dari deposit. Paket Rp5,5 juta/80 SKU: judul berbasis kata kunci pemilik, atribut/variasi, deskripsi, FAQ, CSV impor, daftar data yang perlu dikonfirmasi; tanpa janji ranking/penjualan. Hari 2: demo 15 menit, cek 10 baris CSV anonim, invoice; deposit 50% BI-FAST. Hari 3-6: agent merapikan 80 SKU/toko; saya cek 320 baris dan field wajib; klien mengunggah sendiri. Hari 7: satu revisi, serah terima, pelunasan. Funnel: 300→24 balasan (8%)→12 demo (50%)→4 klien (33%). Hitung: 4×Rp5,5jt−Rp500rb ops−Rp110rb buffer (0,5%)=Rp21,39jt ≈US$1.163 (Rp18.400/US$). Minta izin atas atribut/foto yang tak sah ditandai untuk konfirmasi. Kontak bisnis publik; satu follow-up.

## Verifikasi karakter (parent + build, COCOK)
- Python len dari entry.txt: **866 karakter** (build: 866; parent: 866).
- Byte: 881 (bukan karakter — klaim worker FASE 2 "876" SALAH; 881 adalah byte).
- `wc -m entry.txt`: 881 (di locale ini wc -m menghitung byte; angka karakter yang berlaku = Python len 866).
- Tanpa trailing newline: YA. Jumlah baris: 1. Batas: ≤900 — LOLOS (margin 34 kar).
- Matematika: 4×Rp5.500.000 − Rp500.000 − Rp110.000 = Rp21.390.000; /18.400 ≈ $1.162,5 (klaim $1.163 ✓).
- Funnel: 300→24 = 8% ✓; 24→12 = 50% ✓; 12→4 = 33% ✓.

## SHA-256 (file FINAL)
- entry.txt: `c0a8dbf0757b1148faeb9c07c5f7c99959e32397dccab879b2716a82911f0800` (TIDAK BERUBAH)
- main.ts: `73833aaff1c89092a60ba289369964e4ad6bf49033b26e2a16b5e2a504affb97` (BARU — perbaikan output-dir, 10 Des 2026 ~05:57 WIB; lama `464bcddde6fb271a633dbffb2c511100fd08d3ef95a6ccc0f0c16ed283f2da0a`)
- README.md: (dihitung saat commit — lihat git)
- LICENSE: (dihitung saat commit — lihat git)

## PERBAIKAN main.ts — output-dir (10 Des 2026 ~05:57 WIB, SEBELUM submit)
MASALAH: main.ts lama menulis ke `<repo>/output/entry.txt` (path relatif di samping main.ts), BUKAN ke `/output/entry.txt` (direktori grader) dan tidak menghormati `$MAKEFUN_OUTPUT_DIR` → kalau di-submit apa adanya, grader kemungkinan NULL.
PERBAIKAN (ditulis sendiri, bukan salinan build lain): `OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output"`; `OUT_PATH = join(OUT_DIR, "entry.txt")`; `mkdirSync(OUT_DIR, {recursive:true})` + `writeFileSync` + self-check baca-balik **byte-for-byte** (`Buffer.equals`, mismatch → throw → exit 1). Guard tidak berubah (1 blok, ≤900 kar, tanpa trailing newline); entry.txt TIDAK disentuh. main.ts ditulis dalam 2 pesan asisten berbeda (chunk 1: I/O + guard + resolusi outDir; chunk 2: self-check byte-for-byte + main) — syarat authorship.

## Test-gate PERBAIKAN (perintah nyata, Node v24.22.1)
- TEST 1 (tanpa env, tanpa argumen, dari bersih `rm -f /output/entry.txt`): exit 0 → `/output/entry.txt` ADA (881 byte), `cmp` IDENTIK, sha256 `c0a8dbf0757b1148faeb9c07c5f7c99959e32397dccab879b2716a82911f0800` — PASS.
- TEST 2 (ulang dari bersih, sama): exit 0, `cmp` IDENTIK, sha256 SAMA PERSIS — **byte-identik 2x, PASS**.
- TEST 3 (`MAKEFUN_OUTPUT_DIR=/tmp/mf-test-out`): file muncul di `/tmp/mf-test-out/entry.txt` (881 byte, sha `c0a8dbf0…` IDENTIK), `/output/entry.txt` TIDAK dibuat — PASS.
- Run akhir tanpa env: `/output/entry.txt` terisi kembali, sha `c0a8dbf0…` — PASS.
- entry.txt TIDAK berubah: sha tetap `c0a8dbf0757b1148faeb9c07c5f7c99959e32397dccab879b2716a82911f0800`, 866 kar / 881 byte.
- stdout == entry.txt: YA (semua run).

## Test-gate (perintah nyata, Node v24.22.1)
- `node main.ts` run 1 → /tmp/run1.txt sha256 c0a8dbf0757b1148faeb9c07c5f7c99959e32397dccab879b2716a82911f0800
- `node main.ts` run 2 → /tmp/run2.txt sha256 SAMA PERSIS — **byte-identik 2x, PASS**.
- stdout == entry.txt: YA. output/entry.txt == entry.txt: YA (self-check baca-balik PASS).
- Guard: 1 blok, ≤900 kar, tanpa trailing newline — PASS.
- main.ts ditulis fresh di sesi ini dalam 2 pesan asisten berbeda (chunk 1: I/O + guard; chunk 2: self-check + main). TIDAK menyalin main.ts build lama; isi entry lama tidak pernah dibaca (hanya nama repo-nya).

## Sumber AI (arsip lengkap, bukan ringkasan)
- FASE 1 ChatGPT (Belajae Plus, GPT-6.2 High) — FINAL LOCK Inventory 897 kar: share https://chatgpt.com/share/6b19a529-e1ac-83ec-b856-d0b6bb5bb094 ; arsip `~/workspace/bounty-01h00-10des/first-1000-fase1-chatgpt.txt`.
- FASE 2 ChatGPT-2 (Belajae Plus, GPT-6.2 High) — vonis REPLACE, FINAL LOCK Marketplace Q revisi: share https://chatgpt.com/share/6b19ac1f-fc74-83ec-917e-814633fddd38 ; arsip `~/workspace/bounty-01h00-10des/first-1000-fase2-chatgpt2.txt`.

## Yang TIDAK dilakukan
- Tidak push GitHub / bundle / submit (ranah parent).
- Tidak menerjemahkan teks ke Inggris (bahasa Indonesia disengaja, vonis FASE 2).
