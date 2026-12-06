# Perbandingan V1 vs V2 — "Build a Word Game People Want to Play"

Slug: `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`
Tutup: 7 Des 2026 03:00 WIB (final round = deadline).

- **V1 — "Thaw Words"**: repo `zenganteng0987/word-twist-game`, commit `d1269bc69b61ffc01fc81d739a043d2cdf8bd068`,
  submission `01a23870-12a2-7101-87ac-68fdc3391733`, claim `AF-EBN0G-NJGP2-R6D45-633VX`.
  Posisi API: ronde 1 #4.516/5.671, ronde 2 #8.624/9.678, skor 418.143 (~41,8% win rate) — bawah 11% field.
  Field 14.740 submission, 10 tempat berbayar.
- **V2 — "Tidewords"**: folder `~/workspace/makefun-entries/u-janzen-madsen-2-word-game-v2/`,
  repo yang diusulkan `zenganteng0987/tidewords-game`. Belum di-bundle/submit — parent yang putuskan gerbang.

## Konsep V2 dalam 1 kalimat

Tiap kata yang dimainkan menenggelamkan satu sisi papan 6×6 — pasang surut adalah timernya, papan menyusut
tiap kata, skor sebelum laut mengambil ubin terakhir.

## Scorecard (skill bounty-build-quality, 0–100; tiap kriteria judge 0–20)

| Kriteria judge | V1 Thaw Words | V2 Tidewords | Selisih |
|---|---|---|---|
| 1. Game lengkap, terlihat di screenshot | 16 | 19 | +3 |
| 2. Fun + depth (twist segar, feedback terbaca) | 8 | 17 | +9 |
| 3. Feel + polish (yang pemain lihat/lakukan) | 13 | 16 | +3 |
| 4. Look + originality | 9 | 17 | +8 |
| 5. Structure (file satu job, nama sesuai job) | 14 | 18 | +4 |
| **TOTAL** | **60** | **87** | **+27** |

### Alasan per kriteria

1. **Lengkap (16 vs 19).** V1 lengkap end-to-end (3 ronde + timer 2:30, aturan di layar) — itu nilainya.
   V2 juga lengkap end-to-end (3 ronde, layar how-to / ronde berjalan / akhir ronde) dan terverifikasi
   dimainkan sampai gameEnd; +3 karena cover V2 memuat aturan + kontrol + twist + contoh papan dalam
   satu layar yang terbaca saat dikecilkan, dan tiap layar akhir ronde merangkum skor.
2. **Fun + depth (8 vs 17).** V1 adalah Boggle biasa berbalut es — persis pola yang kalah menurut
   kriteria 2 ("familiar word game with a new skin"); satu-satunya keputusan adalah kata mana menyentuh es.
   V2: tiap kata biayanya sama (satu sisi papan) apa pun panjangnya, jadi kata panjang lebih efisien;
   huruf di sisi yang akan tenggelam bayar +5 (keputusan tiap langkah: selamatkan dulu atau tidak);
   sandbag 1×/ronde adalah keputusan menahan pasang; pengali ronde ×1 / ×1,5 / ×2.
   Minus 3 untuk V2: ronde bisa kehabisan kata sebelum papan habis (pemain tekan End round — jalan keluarnya ada).
3. **Feel + polish (13 vs 16).** V1 punya timer, skor, dan feedback thaw. V2: banner pasang selalu
   menyebut sisi berikutnya; tiap kata dibalas rincian poin ("DIRECT +95 (6 letters. 1 saved from the tide.)");
   sisi terancam digaris putus-putus coral; daftar kata yang dimainkan; status sandbag terlihat.
   Minus 4 untuk V2: tidak ada animasi tenggelam (langsung jadi air) dan tidak ada suara.
4. **Look + originality (9 vs 17).** V1: nama dan es orisinal, tapi konsepnya reskin Boggle.
   V2: konsep, nama, kata-kata, dan tampilan sendiri (identitas laut: tinta laut dalam, busa, pasir, coral);
   tidak meniru game komersial apa pun. Minus 3: gaya visual bersih tapi belum sangat khas.
5. **Structure (14 vs 18).** V1 terpisah cukup rapi. V2: 9 file game, satu job jelas tiap file,
   nama sesuai jobnya (`dictionary.js`, `tide.js`, `scoring.js`, `board.js`, `state.js`, `render.js`,
   `main.js`, `words.js`, `styles.css`). Minus 2: `words.js` adalah satu file data besar (42.775 byte).

## Checklist faktual (cara ukur yang sama untuk keduanya)

| Cek | V1 | V2 |
|---|---|---|
| Game lengkap end-to-end (mulai → akhir ronde → game over) | Ya (3 ronde + timer) | Ya — terverifikasi main penuh 3 ronde sampai gameEnd (2×: simulasi Node 27 kata skor 1.608; klik nyata di Chrome skor 1.752) |
| Twist segar atau skin lama? | Skin lama (Boggle + es) | Segar (pasang menenggelamkan papan; pasang = timer) |
| Aturan + kontrol tampil di screenshot cover? | Ya (how-to di layar) | Ya — cover memuat twist 1 kalimat, demo papan WAVE, 3 aturan, kontrol mouse + keyboard, tombol Start terlihat dalam viewport 1280×800 |
| Feedback tiap langkah terbaca? | Ya (thaw + skor) | Ya — tiap kata: poin + rincian + sisi yang tenggelam; tiap penolakan: alasan ("too short", "not a word I know", "pick a letter touching the last one") |
| Polish yang pemain lihat? | Timer, skor, thaw | Banner pasang, sisi terancam, daftar kata, sandbag, ringkasan akhir ronde |
| Struktur file? | Rapi | 9 file, satu job tiap file (lihat atas) |
| Tanpa console error / tanpa network request? | Tidak diuji ulang di sini | Ya — 0 console/page error di Chrome; semua request hanya ke localhost (10 file lokal) |
| Mobile ~375px? | Tidak diuji ulang di sini | Ya — scrollWidth 375, tanpa horizontal scroll (layar how-to dan layar main) |
| Gate (file/ukuran/dossier)? | Lolos gate (tersubmit) | Dossier lokal tertulis tanpa error: 474.571 byte, teks 74.578 byte (< 160 KiB); 4 screenshot JPEG 1280×800, 36.481–99.411 byte (≤ 256 KiB); index.html 4.865 byte |

## Keputusan (untuk parent)

**V2 jelas lebih baik dari V1: 87 vs 60 (+27).** Selisih terbesar ada di kriteria 2 (+9) dan 4 (+8) —
tepat dua kriteria yang menjatuhkan V1 (posisi ronde 2 #8.624/9.678, bawah 11% field).
Rekomendasi: **lolos gerbang — submit V2** (satu submit saja, slot cap 3, Force_Last).

Catatan jujur: skor V2 adalah penilaian saya sendiri dengan scorecard yang sama untuk kedua versi;
judge final yang memutuskan. Kelemahan V2 yang tersisa: tidak ada animasi/suara, dan ronde kadang
kehabisan kata sebelum papan habis (ditangani tombol End round).
