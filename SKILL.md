---
name: product-design
description: Fondasi desain produk dan alasan di balik setiap keputusan - masalah & pengguna (job story), prinsip produk, tugas utama, arsitektur informasi, alur, hierarki layar, sistem desain, dan catatan keputusan bersumber (hukum UX, heuristik Nielsen, Gestalt, WCAG). Mode - fondasi, keputusan, jelaskan. Pakai saat mulai app atau fitur baru, merancang struktur menu/alur, memilih pola navigasi atau komponen, user bertanya "kenapa desainnya begini", minta alasan/rationale desain, membuat design system/token, atau sebelum ui-polish & copywriter-human dipakai di app yang belum punya docs/design.md.
argument-hint: "[fondasi|keputusan|jelaskan] [app/fitur/layar]"
---

# Product Design

Skill ini menjawab **kenapa** sebuah app dirancang seperti itu, sebelum dan selama dibangun. Hasilnya dokumen pendek di repo app. Dari situ tiap
keputusan bisa ditelusuri: apa masalahnya, pilihan apa saja yang dipertimbangkan, dan prinsip atau bukti apa yang dipakai untuk memilih.

Aplikasi yang bagus terasa: **mudah dipahami** (tidak perlu menebak), **nyaman** (interaksinya wajar), **efisien** (sedikit langkah),
**konsisten** (semua bagian terasa satu produk), dan **berkarakter** (mudah diingat). Kelima rasa itu tidak muncul dari selera; muncul dari
keputusan yang punya alasan.

## Keluarga skill: satu pertanyaan tiap skill

| Skill | Pertanyaan | Hasil |
|---|---|---|
| **product-design** (ini) | Kenapa app ini begini? Apa strukturnya? | `docs/design.md` (fondasi + kartu), `docs/keputusan/NNN-*.md` |
| spek-fitur | Persisnya harus berperilaku bagaimana? | `docs/spek/NNN-*.md` |
| [identitas-brand](https://github.com/randup48/identitas-brand-skill) | Rupanya seperti apa? | logo, palet, font |
| [copywriter-human](https://github.com/randup48/copywriter-human-skill) | Kata apa yang dipakai? | teks layar, kartu suara |
| [ui-polish](https://github.com/randup48/ui-polish-skill) | Sudah rapi, terbaca, dan bekerja di semua ukuran? | perbaikan, audit, critique |
| uji-alur | Alurnya benar-benar bekerja? | test Playwright |
| siap-rilis | Aman dirilis, dan bisa balik? | laporan rilis |

Urutan wajar untuk app baru: product-design `fondasi` → identitas-brand → spek-fitur → bangun (Angular: angular-rapi) → copywriter-human → ui-polish →
uji-alur → siap-rilis. Fitur kecil cukup spek-fitur → bangun → ui-polish. Bug → bedah-bug. Kalau app sudah ada dan punya
`docs/design.md`, baca itu dulu (Langkah 0) dan pakai sebagai patokan.

## Langkah 0
1. Cari `docs/design.md` dan `docs/keputusan/` di repo app. Ada → itu sumber kebenaran; jangan memutuskan ulang yang sudah diputuskan,
   kecuali user minta (lalu catat keputusan baru yang **menggantikan** yang lama).
2. Belum ada → baca README, router, menu, dan halaman yang ada. Simpulkan dulu, lalu tanya user untuk hal yang tidak bisa disimpulkan
   (siapa penggunanya, tugas terpenting, rasa yang diinginkan).

## Aturan tetap
1. **Setiap keputusan punya alasan yang bisa disebut.** Sumber alasan yang sah: prinsip produk app ini, tugas utama pengguna, hukum UX atau
   heuristik ([hukum-ux.md](reference/hukum-ux.md)), konvensi platform, aksesibilitas (WCAG), data atau masukan pengguna, batasan teknis.
   "Karena bagus", "karena app X begitu", atau "biar modern" bukan alasan.
2. **Hukum UX dipakai untuk memutuskan, bukan untuk menghias.** Sebut akibat konkretnya: "Hick: 9 menu → dikelompokkan jadi 3 grup,
   pilihan pertama turun dari 9 ke 3", bukan "sesuai Hick's Law".
3. **Minimal dua pilihan** untuk keputusan yang penting, dengan plus-minus masing-masing. Satu pilihan saja berarti belum dipikirkan.
4. **Pengguna dan tugasnya di depan, fitur di belakang.** Mulai dari situasi pengguna (job story), bukan daftar fitur.
5. **Tanpa overengineering.** Struktur, komponen, dan token secukupnya untuk tugas yang ada. Fitur atau menu baru → tanya user dulu.
6. **Ringkas.** Fondasi muat di satu dokumen yang bisa dibaca 5 menit; satu catatan keputusan ≤ 1 halaman. Tulis mengikuti copywriter-human.
7. **Keputusan user menang.** Kalau user sudah memutuskan sesuatu (tercatat atau dikatakan), catat sebagai keputusan beserta alasannya,
   jangan diperdebatkan ulang di setiap sesi.

## Mode

### fondasi: app atau fitur baru
Ikuti [fondasi.md](reference/fondasi.md), berhenti untuk bertanya di titik yang ditandai. Hasilnya `docs/design.md` dengan urutan:
1. **Masalah & pengguna**: 1–3 job story ("Saat …, saya ingin …, supaya …").
2. **Prinsip produk**: satu kalimat yang menentukan apa yang harus terasa paling mudah.
3. **Tugas utama**: 3–5 tugas + target jumlah langkah.
4. **Arsitektur informasi**: peta app, nama menu, kedalaman (dicek dengan ui-polish `alur.md`).
5. **Alur tugas utama**: langkah + semua state (kosong, memuat, berhasil, gagal, tanpa koneksi).
6. **Hierarki per layar**: satu fokus, aksi utama, apa yang sengaja ditenangkan.
7. **Sistem desain**: token bertingkat (referensi → sistem → komponen) dan daftar komponen yang benar-benar dibutuhkan.
8. **Kartu arah desain** (ui-polish `arah-desain.md`) dan **kartu suara** (copywriter-human `suara.md`).
9. **Keputusan penting** dicatat di `docs/keputusan/` (mode keputusan).
Tulis ke repo hanya setelah user setuju dengan isinya; tampilkan dulu sebagai draf.

### keputusan: catat satu keputusan
Pakai templat [keputusan.md](reference/keputusan.md): konteks, pilihan (≥ 2, plus-minus), keputusan, alasan bersumber, akibat, tingkat yakin,
status. File bernomor `docs/keputusan/NNN-judul-singkat.md`. Keputusan yang sudah dipakai tidak diedit; kalau berubah, buat yang baru dengan
status "menggantikan NNN" dan tandai yang lama "digantikan oleh NNN".

### jelaskan: kenapa layar ini begini?
1. Baca `docs/design.md`, catatan keputusan, dan kode layar itu; lihat screenshot-nya.
2. Untuk tiap elemen utama (posisi, ukuran, warna, urutan, teks, interaksi): sebut alasannya dari sumber di Aturan 1.
3. Elemen tanpa alasan yang bisa disebut → tandai sebagai kandidat untuk dihapus atau diubah, dan tanya user.
4. Hasilnya tabel *Elemen · Keputusan · Alasan · Sumber*. Kalau user ingin menyimpannya, jadikan catatan keputusan.

## Sepuluh aspek yang selalu dipertimbangkan
Hierarki visual · Arsitektur informasi · Navigasi & alur · Konsistensi & sistem desain · Interaksi & state · Kemudahan & beban kognitif ·
Tipografi, warna & komposisi · Responsif & aksesibilitas · Konten & state kosong · Performa yang terasa.
Untuk tiap aspek: apa yang harus diputuskan, pertanyaan pemandu, dan default yang aman ada di [sepuluh-aspek.md](reference/sepuluh-aspek.md).

## Alat
`node scripts/cek-desain.mjs <repo>` (Node ≥ 18, tanpa dependensi): bagian `docs/design.md` yang belum ada atau kosong, catatan keputusan tanpa alasan, dengan satu pilihan
saja, atau beralasan "biar modern", status yang tidak sinkron, dan tautan putus. Jalankan setelah mode `fondasi` dan `keputusan`. App kecil boleh sengaja tidak punya
semua bagian; sebut alasannya, jangan mengisi demi script. `node scripts/selftest.mjs` wajib lulus setelah script diubah.

## Dasar keputusan
[dasar.md](reference/dasar.md) mencatat sumber tiap aturan, kekuatan buktinya (**A** standar · **B** riset · **C** panduan ahli · **D** pendapat), dan batasnya.
- Mengusulkan sesuatu yang mengubah hasil → sebut dasarnya dan tingkatnya. Tingkat D ditawarkan sebagai pilihan, tidak disebut aturan.
- Keputusan baru yang belum ada di sana → cari sumbernya dulu, termasuk yang membantah. Tidak ketemu → bilang terus terang bahwa itu pendapat.
- Jangan pernah mengarang sumber, angka, atau kutipan.

## Referensi

| File | Isi | Baca saat |
|---|---|---|
| [fondasi.md](reference/fondasi.md) | langkah mode fondasi + templat tiap bagian | app/fitur baru |
| [sepuluh-aspek.md](reference/sepuluh-aspek.md) | sepuluh aspek: keputusan, pertanyaan, default | merancang atau menjelaskan layar |
| [hukum-ux.md](reference/hukum-ux.md) | hukum UX, heuristik Nielsen, Gestalt, batas waktu respons, POUR; masing-masing dengan akibat konkret di UI | memberi alasan |
| [keputusan.md](reference/keputusan.md) | templat catatan keputusan + contoh | mencatat keputusan |
| [belajar.md](reference/belajar.md) | urutan prioritas belajar/menilai, produk acuan, artifact belajar user | user ingin belajar, atau memilih apa yang dikerjakan dulu saat waktu terbatas |
| [sumber.md](reference/sumber.md) | sumber yang dibaca dan apa yang diambil | menambah atau memeriksa aturan |
