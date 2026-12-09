# BUKTI SUBMIT — The First $1,000 Playbook v-next (Airbnb Guest Guidebook Pack)

Bounty: https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519
Repo (rencana parent): https://github.com/Junior-Coding-ID/first-1000-playbook (repo baru)
Pot: $2, 8 tempat dibayar (juara 1 $0,64). Deadline: 10 Des 2026 08:00 WIB.

## Entry (FINAL LOCK, FASE 2 Gemini REPLACE)

> Days 1-3: An AI agent reviews 250 public Airbnb/VRBO listings from hosts with 3-10 units whose reviews cite confusing check-in, parking, or Wi-Fi. Via each host's public direct-booking site or business email, it sends a free 1-page sample check-in card built strictly from public listing info, pitching a $295 Guest Guidebook Pack (branded digital manual, 15-item FAQ, bilingual check-in/out templates). Days 4-6: After a 50% Stripe deposit, the host shares house rules; the agent drafts the pack in 24 hours, you verify details, and collect the 50% balance before handoff. Math: 4 hosts x $295 = $1,180 gross; minus 5% payment fees ($59) and $0 startup cost (free AI/docs tiers) = $1,121 net. Funnel: 250 hosts -> 20 replies (8%) -> 4 buyers (20% of replies); both payments must clear before day 7. Main risk: hosts delaying house notes past day 5.

- 849 karakter, 1 blok, tanpa newline akhir (849 byte, UTF-8, 0 newline di dalam).
- Gate RULES.txt: /output/entry.txt UTF-8, 1–900 karakter, bukan hanya whitespace → LOLOS (849 kar).
- Aritmetika (parent verifikasi): 4 × $295 = $1.180; fee 5% × $1.180 = $59; net $1.180 − $59 − $0 = $1.121. BENAR.
- Ini entry PERTAMA Yono di bounty ini (tidak ada entry sebelumnya yang diganti).
- Cadangan — real estate Stale-Listing Relaunch Kit (847 kar, teks lengkap di arsip FASE 2): TIDAK dipakai sebagai entry.
- FASE 1 lock yang diganti: Shopify plan (812 kar, skor 17/25) — bukan entry yang sudah di-submit, melainkan kandidat FASE 1 yang ditolak FASE 2.

## Bukti build (fresh write, direktori baru)

- Direktori: ~/workspace/bounty-21h00-09des/first-1000-build/ (baru).
- entry.txt sha256: 88a8204cd970760b664eb41731aaa34838d5967e662d4ecd7e27ea6982916276
- main.ts sha256: 4daef592c583105fd2a486a8289b92fdccf420839d3b27168a89816f1897b5cd
- PERBAIKAN thinking_revised (submit pertama DITOLAK 01a25bb6-c459-708c-8a6d-0c87f8b6ed8f, 9 Des 23:52 WIB): main.ts versi lama hanya ditulis dalam 1 pesan. Versi ini ditulis ulang fresh di sesi fix ini dalam 2 pesan terpisah — tulis penuh dulu, dijalankan, lalu edit perbaikan nyata (cek konsistensi funnel 250→20 (8%)→4 (20%) + verifikasi string funnel di entry) di pesan edit terpisah, plus edit ke-3: ganti import.meta.dirname (Node ≥20.11 saja) dengan dirname(fileURLToPath(import.meta.url)) yang aman di semua Node modern. entry.txt TIDAK berubah (sha256 tetap 88a8204c…).
- README.md sha256: 7c0468842603ec9c3e11f5e01d1dc4c5b18bca3a127391c1ec0a279a0e95e706
- LICENSE sha256: 376c0e73a274e9dc3d43dda6ccfe0b21e707cd192150b93f4793509d9d0cf326
- main.ts mengandung entry verbatim + pesan kedua yang berbeda (BUILD_NOTE: "v-next: the agent sells a Guest Guidebook Pack to short-stay hosts — sample card first, 50% deposit, balance before handoff, four hosts to $1,121 net.") → ≥2 string: YA.
- main.ts ditulis fresh di sesi ini dalam 2 pesan tulis terpisah (konstanta + validasi, lalu resolver + writer). BUKAN salinan kode sesi lain.
- REVISI FIX (sesi ini, 10 Des ~00:00 WIB): main.ts ditulis ulang fresh + direvisi di pesan edit terpisah (cek funnel). Tes 2x SETELAH revisi: `MAKEFUN_OUTPUT_DIR=/tmp/f1000-fix2 node main.ts` dan `/tmp/f1000-fix3` — output byte-identik: YA (cmp lolos); output == entry.txt: YA (cmp lolos). Node v24.22.1. Output: 849 karakter. Aritmetika dicek program: 4×$295=$1.180, fee 5%=$59, net $1.121; funnel 250→20 (8%)→4 (20%) — semua lolos.
- README.md: 3 badge make.fun sebagai gambar BER-LINK ke halaman bounty + baris link bounty eksplisit.
- LICENSE: MIT lengkap, baris pertama "SPDX-License-Identifier: MIT".
- kit/ TIDAK ikut commit / TIDAK ada di direktori ini.

## Sumber AI

- FASE 1 (ChatGPT, Belajae Plus, GPT-6.2 High, 3 prompt): https://chatgpt.com/share/6b197ea8-2794-83ec-8596-7ffef05a2b4a — FINAL LOCK Shopify (duel D 66/75). KOREKSI PARENT: hitungan ChatGPT salah — Shopify sebenarnya 812 kar (bukan 872), cadangan plumbing/HVAC 813 kar (bukan 865); keduanya tetap lolos gate ≤900. Fee 8% = cadangan perencanaan, bukan tarif Stripe/PayPal terverifikasi.
- FASE 2 (Gemini, agungbuyuang Pro, Neon Tinggi Prompt 1–2, 3 prompt): sesi https://gemini.google.com/app/72756cbce4439344 — REPLACE Shopify → Airbnb Guest Guidebook Pack (duel 21/25 vs 17/25; aritmetika kedua finalis benar; cek duplikasi 6 frasa kunci 0 hasil). CATATAN DEGRADED: setelah Prompt 2 muncul banner "Batas tercapai… reset 10 Des pukul 03.06" dan pemilih model menunjukkan "Otomatis" — Prompt 3 (vonis + cek duplikasi) kemungkinan dijawab model fallback otomatis, BUKAN Neon Tinggi. Share link /share/ TIDAK didapat (hanya URL aplikasi di atas). Gemini menghitung ulang FASE 1 dari nol: 812/813 kar, cocok dengan koreksi parent.
- Arsip FASE 1: ~/workspace/bounty-21h00-09des/minis-wave2/first-1000-fase1-chatgpt.txt
- Arsip FASE 2: ~/workspace/bounty-21h00-09des/minis-wave2/first-1000-fase2-gemini.txt
